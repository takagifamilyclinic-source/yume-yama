# Blender の 台本：こまかい 網目を 三角の 数だけ へらし、絵を はる 場所（UV）を きめる。 blender -b --factory-startup -P herasu.py -- 入.npz 出.npz
import math
import sys
import bpy
import numpy as np

src, dst = sys.argv[sys.argv.index("--") + 1 :][:2]
z = np.load(src)
n = int(z["n"])
bpy.ops.wm.read_factory_settings(use_empty=True)
obs = []
for i in range(n):
    me = bpy.data.meshes.new(f"k{i}")
    v, f = z[f"v{i}"], z[f"f{i}"]
    me.vertices.add(len(v))
    me.vertices.foreach_set("co", v.astype(np.float32).ravel())
    me.loops.add(f.size)
    me.loops.foreach_set("vertex_index", f.astype(np.int32).ravel())
    me.polygons.add(len(f))
    me.polygons.foreach_set("loop_start", np.arange(0, f.size, 3, dtype=np.int32))
    me.update(calc_edges=True)
    ob = bpy.data.objects.new(f"k{i}", me)
    bpy.context.collection.objects.link(ob)
    m = ob.modifiers.new("h", "DECIMATE")
    m.ratio = min(1, int(z["tris"][i]) / len(f))
    m.use_collapse_triangulate = True
    dg = bpy.context.evaluated_depsgraph_get()
    low = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    ob.modifiers.clear()
    ob.data = low
    a = low.attributes.new("kata", "INT", "FACE")
    a.data.foreach_set("value", np.full(len(low.polygons), i, np.int32))
    obs.append(ob)
for ob in obs:
    ob.select_set(True)
bpy.context.view_layer.objects.active = obs[0]
if n > 1:
    bpy.ops.object.join()
ob = bpy.context.view_layer.objects.active
me = ob.data
me.uv_layers.new(name="uv")
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=0.0, area_weight=0.3)
bpy.ops.uv.average_islands_scale()
bpy.ops.object.mode_set(mode="OBJECT")
kata = np.empty(len(me.polygons), np.int32)
me.attributes["kata"].data.foreach_get("value", kata)
uv = np.empty(len(me.loops) * 2, np.float32)
me.uv_layers[0].data.foreach_get("uv", uv)
uv = uv.reshape(-1, 2)
uv *= z["uv"][np.repeat(kata, 3)][:, None]  # 顔や 目は 絵を こまかく
me.uv_layers[0].data.foreach_set("uv", uv.ravel())
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.uv.select_all(action="SELECT")
bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method="FRACTION", margin=0.0035, shape_method="CONCAVE")
bpy.ops.object.mode_set(mode="OBJECT")
me.uv_layers[0].data.foreach_get("uv", uv.reshape(-1))
uv = np.empty(len(me.loops) * 2, np.float32)
me.uv_layers[0].data.foreach_get("uv", uv)
co = np.empty(len(me.vertices) * 3, np.float32)
me.vertices.foreach_get("co", co)
vi = np.empty(len(me.loops), np.int32)
me.loops.foreach_get("vertex_index", vi)
np.savez(dst, v=co.reshape(-1, 3), f=vi.reshape(-1, 3), uv=uv.reshape(-1, 3, 2), kata=kata)
print("へらした", len(vi) // 3, "三角", flush=True)
