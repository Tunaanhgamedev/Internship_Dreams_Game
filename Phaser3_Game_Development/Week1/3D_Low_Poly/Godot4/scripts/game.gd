extends RefCounted

const DIR = [Vector2i.UP, Vector2i.RIGHT, Vector2i.DOWN, Vector2i.LEFT]

static func initial(level: Dictionary) -> Dictionary:
	var start = level.start
	return {"pos": Vector2i(start[0], start[1]), "d": int(start[2]),
		"n": level.grid.size(), "map": "".join(level.grid), "open": false}

static func tile(s: Dictionary, p: Vector2i) -> String:
	if p.x < 0 or p.y < 0 or p.x >= s.n or p.y >= s.n:
		return "#"
	return s.map[p.y * s.n + p.x]

static func put(s: Dictionary, p: Vector2i, t: String):
	var i: int = p.y * s.n + p.x
	s.map = s.map.left(i) + t + s.map.substr(i+1)

static func step(s: Dictionary, c: String) -> Dictionary:
	var a = s.duplicate()
	var front: Vector2i = s.pos + DIR[s.d]
	var beyond: Vector2i = front + DIR[s.d]
	match c:
		"L", "R":
			a.d = (s.d + (1 if c == "R" else 3)) % 4
		"A":
			if tile(s,s.pos) != "S" or s.open:
				return {"error": "Hãy đứng trên công tắc chưa bật!"}
			a.open = true
		_:
			if c == "J" and tile(s,front) != "~":
				return {"error": "Chỉ nhảy qua một ô nước!"}
			if c == "P":
				if tile(s,front) != "C" or not tile(s,beyond) in [".","~"]:
					return {"error": "Cần thùng và chỗ trống phía sau!"}
				put(a,front,".")
				put(a,beyond,"+" if tile(s,beyond) == "~" else "C")
			a.pos = beyond if c == "J" else front
			match tile(a,a.pos):
				"D":
					if not s.open:
						return {"error": "Bật công tắc để mở cổng!"}
				"#", "C":
					return {"error": "Bị chặn rồi! Thử hướng khác nhé."}
				"~":
					return {"error": "Cẩn thận nước! Hãy nhảy qua."}
				"B":
					put(a,a.pos,".")
	return a
