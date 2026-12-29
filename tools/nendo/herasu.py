# Blender の 台本。 blender -b --factory-startup -P herasu.py -- 入.npz 出.npz
#   入に tris が ある とき … こまかい 網目を 三角の 数だけ へらす
#   入に bunke が ある とき … 絵を はる 場所（UV）を きめる。bunke＝三角ごとの 組（ちがう 組は べつの 紙に 切り分ける）
import math
import sys
import bpy
import numpy as np

src, dst = sys.argv[sys.argv.index("--") + 1 :][:2]
z = np.load(src)
bpy.ops.wm.read_factory_settings(use_empty=True)


def ami(name, v, f):
    me = bpy.data.meshes.new(name)
    me.vertices.add(len(v))
    me.vertices.foreach_set("co", v.astype(np.float32).ravel())
    me.loops.add(f.size)
    me.loops.foreach_set("vertex_index", f.astype(np.int32).ravel())
    me.polygons.add(len(f))
    me.polygons.foreach_set("loop_start", np.arange(0, f.size, 3, dtype=np.int32))
    me.update(calc_edges=True)
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    return ob


def yomu(me):
    co = np.empty(len(me.vertices) * 3, np.float32)
    me.vertices.foreach_get("co", co)
    vi = np.empty(len(me.loops), np.int32)
    me.loops.foreach_get("vertex_index", vi)
    return co.reshape(-1, 3), vi.reshape(-1, 3)


def herasu():
    V, T, K, n = [], [], [], 0
    for i in range(int(z["n"])):
        f = z[f"f{i}"]
        ob = ami(f"k{i}", z[f"v{i}"], f)
        m = ob.modifiers.new("h", "DECIMATE")
        m.ratio = min(1, int(z["tris"][i]) / len(f))
        m.use_collapse_triangulate = True
        v, t = yomu(bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())))
        bpy.data.objects.remove(ob)
        V.append(v)
        T.append(t + n)
        K.append(np.full(len(t), i, np.int32))
        n += len(v)
    np.savez(dst, v=np.concatenate(V), f=np.concatenate(T), kata=np.concatenate(K))


def hiraku():
    f, b = z["f"], z["bunke"].astype(np.int64)
    # 組が ちがう となりどうしは、点を 分けて 切りはなす
    _, i, t = np.unique(f.astype(np.int64).ravel() + np.repeat(b, 3) * (len(z["v"]) + 1), return_index=True, return_inverse=True)
    ob = ami("e", z["v"][f.ravel()[i]], t.reshape(-1, 3))
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob
    me = ob.data
    me.uv_layers.new(name="uv")
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=0.0, area_weight=0.3)
    bpy.ops.uv.average_islands_scale()
    bpy.ops.object.mode_set(mode="OBJECT")
    uv = np.empty(len(me.loops) * 2, np.float32)
    me.uv_layers[0].data.foreach_get("uv", uv)
    uv = uv.reshape(-1, 2) * z["uv"][np.repeat(z["kata"], 3)][:, None]  # 顔や 目は 絵を こまかく
    me.uv_layers[0].data.foreach_set("uv", uv.ravel())
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.select_all(action="SELECT")
    bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method="FRACTION", margin=0.0035, shape_method="AABB" if "shita" in z else "CONCAVE")  # 下がきは 四角で つめる（速い）
    bpy.ops.object.mode_set(mode="OBJECT")
    uv = np.empty(len(me.loops) * 2, np.float32)
    me.uv_layers[0].data.foreach_get("uv", uv)
    np.savez(dst, uv=uv.reshape(-1, 3, 2))


herasu() if "tris" in z else hiraku()
print("できた", flush=True)
