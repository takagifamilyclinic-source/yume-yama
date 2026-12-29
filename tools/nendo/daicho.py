# 台帳：モデルの 名前 → それを 作る ファイル（「:」の あとは、作る ときに わたす 言葉）
NAKAMA = {
    "nakama-1": "n1_hiyoko",
    "nakama-2": "n2_usagi",
    "nakama-3": "n3_risu",
    "nakama-4": "n4_kotori",
    "nakama-5": "n5_kitsune",
    "nakama-6": "n6_yagi",
    "nakama-7": "n7_fukurou",
    "nakama-8": "n8_ryuu",
}
TEKI = {
    "enemy-g1-math": "t1_donguri",
    "enemy-g1-kanji": "t1_sumipota",
    "enemy-g2-math": "t2_sorobird",
    "enemy-g2-kanji": "t2_chochin",
    "enemy-g3-math": "t3_kani",
    "enemy-g3-kanji": "t3_hon",
    "enemy-g3-rika": "t3_hotaru",
    "enemy-g3-shakai": "t3_maimai",
    "enemy-g4-math": "t4_zenmai",
    "enemy-g4-kanji": "t4_hakase",
    "enemy-g4-rika": "t4_potal",
    "enemy-g4-shakai": "t4_dondoko",
    "enemy-g5-math": "t5_crystal",
    "enemy-g5-kanji": "t5_fudegitsune",
    "enemy-g6-math": "t6_hoshidora",
    "enemy-g6-kanji": "t6_ponpoko",
}
NUSHI = {
    "boss-g1": "b1_king",
    "boss-g2": "b2_gorogoro",
    "boss-g3": "b3_kinoko",
    "boss-g4": "b4_kuma",
    "boss-g5": "b5_mokumoku",
    "boss-g6": "b6_ougon",
}
SHUJINKOU = {f"hero-{p}-{n}": f"s_{p}:{n}" for p in ("p1", "p2") for n in (1, 2, 3, 4)}
DAICHO = {**NAKAMA, **TEKI, **NUSHI, **SHUJINKOU}
KUMI = {"nakama": list(NAKAMA), "teki": list(TEKI), "nushi": list(NUSHI), "shujinkou": list(SHUJINKOU), "all": list(DAICHO)}
