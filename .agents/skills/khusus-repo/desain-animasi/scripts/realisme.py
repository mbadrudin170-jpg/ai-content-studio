"""Helper realisme untuk Blender (diuji di 5.3.1)."""
import math
import random

import bpy
from mathutils import Vector


def _linear(c):
    v = c / 255
    return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4


# nama: (sRGB, metallic, roughness min, roughness max, tinggi bump m, skala noise per m,
#        variasi warna 0-1, regangan pola sumbu X)
PRESET = {
    "kayu": ((160, 120, 80), 0, 0.55, 0.8, 0.001, 30, 0.6, 0.08),
    "beton": ((140, 140, 140), 0, 0.75, 0.95, 0.003, 22, 0.45, 1),
    "plastik_hitam": ((40, 40, 40), 0, 0.3, 0.5, 0.0001, 60, 0.1, 1),
    "kain": ((150, 70, 60), 0, 0.8, 0.95, 0.0005, 200, 0.25, 1),
    "daun": ((75, 110, 45), 0, 0.5, 0.75, 0.0004, 60, 0.35, 1),
    "baja": ((196, 199, 199), 1, 0.25, 0.5, 0.0001, 40, 0.08, 1),
    "emas": ((255, 226, 155), 1, 0.12, 0.3, 0.0001, 40, 0.04, 1),
}


def setup_render(fps=30, res=(1080, 1920), samples=128, persen=100):
    s = bpy.context.scene
    s.unit_settings.system = "METRIC"
    s.unit_settings.scale_length = 1.0
    r = s.render
    r.engine = "CYCLES"
    r.fps, r.fps_base = fps, 1.0
    r.resolution_x, r.resolution_y = res
    r.resolution_percentage = persen
    r.use_motion_blur = True
    r.motion_blur_shutter = 0.5
    s.cycles.samples = samples
    s.cycles.use_adaptive_sampling = True
    s.cycles.adaptive_threshold = 0.01
    s.cycles.use_denoising = True
    s.cycles.seed = 0
    s.view_settings.view_transform = "AgX"


def material(nama, jenis, warna=None):
    """PBR dengan roughness dan bump bervariasi. warna: (r, g, b) sRGB 0-255."""
    srgb, metal, rmin, rmax, tinggi, skala, variasi, regang = PRESET[jenis]
    m = bpy.data.materials.new(nama)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Metallic"].default_value = metal
    # koordinat Object: skala pola mengikuti meter jika scale objek sudah di-apply
    koor = nt.nodes.new("ShaderNodeTexCoord")
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = skala
    noise.inputs["Detail"].default_value = 8
    pemetaan = nt.nodes.new("ShaderNodeMapping")
    pemetaan.inputs["Scale"].default_value = (regang, 1, 1)
    nt.links.new(koor.outputs["Object"], pemetaan.inputs["Vector"])
    nt.links.new(pemetaan.outputs["Vector"], noise.inputs["Vector"])
    dasar = [_linear(c) for c in warna or srgb]
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    elemen = ramp.color_ramp.elements
    elemen[0].position, elemen[1].position = 0.35, 0.65
    elemen[0].color = (*(c * (1 - variasi) for c in dasar), 1)
    elemen[1].color = (*(min(c * (1 + variasi * 0.4), 1) for c in dasar), 1)
    nt.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    peta = nt.nodes.new("ShaderNodeMapRange")
    peta.inputs["From Min"].default_value = 0.3
    peta.inputs["From Max"].default_value = 0.7
    peta.inputs["To Min"].default_value = rmin
    peta.inputs["To Max"].default_value = rmax
    nt.links.new(noise.outputs["Fac"], peta.inputs["Value"])
    nt.links.new(peta.outputs["Result"], bsdf.inputs["Roughness"])
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Distance"].default_value = tinggi
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return m


def bevel(obj, lebar=0.002, segmen=3):
    mod = obj.modifiers.new("Bevel", "BEVEL")
    mod.width = lebar
    mod.segments = segmen
    mod.limit_method = "ANGLE"
    mod.harden_normals = True
    for p in obj.data.polygons:
        p.use_smooth = True
    return mod


def dunia(hdri=None, kekuatan=1.0, tinggi_matahari=35, arah=120):
    w = bpy.data.worlds.new("W_Realis")
    bpy.context.scene.world = w
    w.use_nodes = True
    nt = w.node_tree
    bg = next(n for n in nt.nodes if n.type == "BACKGROUND")
    if hdri:
        tex = nt.nodes.new("ShaderNodeTexEnvironment")
        tex.image = bpy.data.images.load(bpy.path.abspath(hdri))
    else:
        tex = nt.nodes.new("ShaderNodeTexSky")
        jenis = [e.identifier for e in tex.bl_rna.properties["sky_type"].enum_items]
        tex.sky_type = "MULTIPLE_SCATTERING" if "MULTIPLE_SCATTERING" in jenis else "NISHITA"
        tex.sun_elevation = math.radians(tinggi_matahari)
        tex.sun_rotation = math.radians(arah)
        kekuatan *= 0.1  # langit fisik jauh lebih terang daripada HDRI biasa
    nt.links.new(tex.outputs["Color"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = kekuatan
    return w


def kamera(nama, posisi, target, lensa=50, fstop=2.8):
    data = bpy.data.cameras.new(nama)
    data.lens = lensa
    data.sensor_fit = "VERTICAL"
    data.sensor_height = 36
    data.dof.use_dof = True
    data.dof.aperture_fstop = fstop
    data.dof.focus_distance = (Vector(target) - Vector(posisi)).length
    cam = bpy.data.objects.new(nama, data)
    cam.location = posisi
    cam.rotation_euler = (Vector(target) - Vector(posisi)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.collection.objects.link(cam)
    bpy.context.scene.camera = cam
    return cam


def getar(cam, mulai, selesai, amp=0.004, seed=7):
    """Getaran handheld halus lewat delta_location, deterministik."""
    acak = random.Random(seed)
    fps = bpy.context.scene.render.fps
    fase = [[acak.uniform(0, math.tau) for _ in range(3)] for _ in range(3)]
    for f in range(mulai, selesai + 1):
        t = f / fps
        cam.delta_location = [
            amp * sum(math.sin(math.tau * hz * t + p) / (i + 1)
                      for i, (hz, p) in enumerate(zip((0.7, 1.9, 3.7), sumbu)))
            for sumbu in fase
        ]
        cam.keyframe_insert("delta_location", frame=f)


def jatuh(obj, mulai, selesai, z0, lantai, pantul=0.4, g=9.81):
    """Jatuh bebas dengan pantulan. lantai = z titik origin saat objek diam."""
    fps = bpy.context.scene.render.fps / bpy.context.scene.render.fps_base
    z, v, sub = z0, 0.0, 20
    for f in range(mulai, selesai + 1):
        obj.location.z = z
        obj.keyframe_insert("location", index=2, frame=f)
        for _ in range(sub):
            dt = 1 / (fps * sub)
            v -= g * dt
            z += v * dt
            if z < lantai:
                z = lantai
                v = -v * pantul if abs(v) > 0.25 else 0.0