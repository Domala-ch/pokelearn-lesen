# Rocketbox avatar (FBX + TGA) -> compact GLB for the web: bust only, selected shape keys, resized textures
# usage: python3 rb_convert.py <facial.fbx> <textures dir> <out.glb>
import sys, os, glob
from PIL import Image
src, texdir, out = sys.argv[-3], sys.argv[-2], sys.argv[-1]
tmp = os.path.join(os.path.dirname(out), 'tex_' + os.path.basename(out).split('.')[0]); os.makedirs(tmp, exist_ok=True)
SIZES = {'head_color': 2048, 'head_normal': 1024, 'body_color': 1024, 'body_normal': 512, 'opacity_color': 1024}
TEX = {}
for p in glob.glob(os.path.join(texdir, '*.tga')):
    fn = os.path.basename(p); key = next((k for k in SIZES if k in fn), None)
    if not key or 'wrinkle' in fn: continue
    im = Image.open(p); alpha = key == 'opacity_color'
    im = im.convert('RGBA' if alpha else 'RGB')
    if im.size[0] > SIZES[key]: im = im.resize((SIZES[key], SIZES[key]), Image.LANCZOS)
    dst = os.path.join(tmp, key + ('.png' if alpha else '.jpg'))
    im.save(dst, **({} if alpha else {'quality': 90}))
    TEX[key] = dst; print('tex', key, im.size, os.path.getsize(dst))
import bpy, bmesh
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.fbx_import(filepath=src)
mesh = next(o for o in bpy.data.objects if o.type == 'MESH')
me = mesh.data
# fresh, simple materials (colour + normal map; hair and lashes with alpha)
def make(name, color, normal=None, alpha=False, rough=0.6):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    bsdf = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(color)
    nt.links.new(t.outputs[0], bsdf.inputs['Base Color'])
    if alpha: nt.links.new(t.outputs[1], bsdf.inputs['Alpha'])
    if normal:
        tn = nt.nodes.new('ShaderNodeTexImage'); tn.image = bpy.data.images.load(normal); tn.image.colorspace_settings.name = 'Non-Color'
        nm = nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(tn.outputs[0], nm.inputs['Color']); nt.links.new(nm.outputs[0], bsdf.inputs['Normal'])
    bsdf.inputs['Roughness'].default_value = rough; bsdf.inputs['Metallic'].default_value = 0
    return m
for i, slot in enumerate(mesh.material_slots):
    n = slot.material.name
    if 'opacity' in n: slot.material = make('hair', TEX['opacity_color'], alpha=True, rough=0.5)
    elif 'head' in n: slot.material = make('head', TEX['head_color'], TEX.get('head_normal'), rough=0.58)
    else: slot.material = make('body', TEX['body_color'], TEX.get('body_normal'), rough=0.8)
# keep the bust: delete everything below the chest and the arms from the elbow down
mw = mesh.matrix_world
vg = {g.index: g.name for g in mesh.vertex_groups}
LOW = ('Thigh', 'Calf', 'Foot', 'Toe', 'Pelvis', 'Forearm', 'Hand', 'Finger')
def dominant(v):
    best, bw = '', 0
    for g in v.groups:
        if g.weight > bw: bw, best = g.weight, vg[g.group]
    return best
zs = [(mw @ v.co).z for v in me.vertices]; head_z = max(zs); cut = head_z - 0.62
kill = {v.index for v in me.vertices if any(k in dominant(v) for k in LOW) or (mw @ v.co).z < cut}
keys = me.shape_keys.key_blocks
for k in list(keys):
    if not (k.name == 'Basis' or k.name.startswith('AA_VI_') or k.name.startswith('AK_')): mesh.shape_key_remove(k)
bm = bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table()
bmesh.ops.delete(bm, geom=[bm.verts[i] for i in kill], context='VERTS')
bm.to_mesh(me); bm.free()
for k in me.shape_keys.key_blocks:
    n = k.name
    if n.startswith('AA_VI_'): k.name = 'v_' + n.split('_', 3)[3]
    elif n.startswith('AK_'): k.name = n.split('_', 2)[2]
print('verts', len(me.vertices), 'polys', len(me.polygons), 'keys', len(me.shape_keys.key_blocks), 'height', round(head_z, 3))
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_image_format='AUTO',
    export_morph=True, export_morph_normal=False, export_morph_tangent=False, export_try_sparse_sk=True,
    export_skins=True, export_animations=False, export_yup=True, export_apply=False, export_tangents=False,
    export_materials='EXPORT', export_extras=False, export_cameras=False, export_lights=False)
print('written', out, os.path.getsize(out))
