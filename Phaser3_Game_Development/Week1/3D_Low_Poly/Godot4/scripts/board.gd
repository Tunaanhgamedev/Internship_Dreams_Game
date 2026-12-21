extends Node3D

const Game = preload("res://scripts/game.gd")
const WHITE = "fffdf3"
const INK = "173552"
const MINT = "0dc9ab"
var bot = Node3D.new()
var terrain = Node3D.new()
var camera = Camera3D.new()
var meshes = {}
var materials = {}
var last = ""
var n = 4
var crate: Node3D

func part(parent: Node3D, color: String, x, y, z, w, h, depth, shape="box") -> MeshInstance3D:
	var item = MeshInstance3D.new()
	if not meshes.has(shape):
		var mesh
		if shape == "box":
			mesh = BoxMesh.new()
		elif shape == "rock":
			mesh = SphereMesh.new()
			mesh.height = 1
			mesh.radial_segments = 7
			mesh.rings = 3
		else:
			mesh = CylinderMesh.new()
			mesh.height = 1
			mesh.radial_segments = 12 if shape == "disk" else 6
			if shape == "cone":
				mesh.top_radius = 0
			if shape == "arrow":
				mesh.top_radius = 0
				mesh.radial_segments = 3
		meshes[shape] = mesh
	if not materials.has(color):
		var mat = StandardMaterial3D.new()
		mat.albedo_color = Color(color)
		mat.roughness = 1.0
		materials[color] = mat
	item.mesh = meshes[shape]
	item.material_override = materials[color]
	item.position = Vector3(x,y,z)
	item.scale = Vector3(w,h,depth)
	parent.add_child(item)
	return item

func _ready():
	add_child(terrain)
	add_child(bot)
	add_child(camera)
	camera.projection = Camera3D.PROJECTION_ORTHOGONAL
	camera.position = Vector3(4,10,8)
	camera.look_at(Vector3.ZERO)
	camera.current = true
	var env = Environment.new()
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color("e7f5ff")
	env.ambient_light_energy = 0.65
	camera.environment = env
	var sun = DirectionalLight3D.new()
	add_child(sun)
	sun.rotation_degrees = Vector3(-55,-32,0)
	sun.light_energy = 0.95
	get_viewport().size_changed.connect(fit)
	part(bot,"48875c",0,.018,0,.66,.02,.53,"disk")
	part(bot,MINT,0,.36,0,.47,.34,.38)
	part(bot,WHITE,0,.71,0,.77,.53,.59)
	part(bot,INK,0,.72,-.277,.68,.39,.11)
	for i in [-1,1]:
		part(bot,"79ffff",i*.145,.74,-.343,.075,.17,.04)
		part(bot,INK,i*.163,.129,0,.233,.2,.32)
		part(bot,WHITE,i*.313,.369,0,.15,.27,.23)
		part(bot,MINT,i*.373,.708,0,.08,.25,.26)
		part(bot,"7cd51c",i*.132,1.1,0,.37,.143,.2,"rock").rotation.z=i*.52
	part(bot,"379745",0,1,0,.05,.23,.05)
	part(bot,"ff502d",0,.09,-.56,.56,.43,.12,"arrow").rotation.x=-PI/2

func fit():
	var size = get_viewport().get_visible_rect().size
	camera.size = max(n*1.06+1.2,(n*1.39+.4)*size.y/max(1.0,size.x))

func build(s: Dictionary):
	for child in terrain.get_children():
		child.queue_free()
	crate = null
	n = s.n
	for i in range(n*n):
		var x = i%n
		var z = floori(float(i)/n)
		var t = s.map[i]
		var g = Node3D.new()
		terrain.add_child(g)
		g.position = Vector3(x-(n-1)*.5,0,z-(n-1)*.5)
		part(g,"a56340",0,-.394,0,.994,.54,.994)
		part(g,"e89c56",0,-.244,0,1,.21,1)
		var grass = "98dc52" if (x+z)%2 else "b6e967"
		part(g,"20bdee" if t=="~" else grass,0,-.094,0,.975,.19,.975)
		match t:
			"~":
				for k in [-1,1]:
					part(g,"9ef7ff",k*.129,.009,k*.21,.34,.019,.047)
			"+":
				for j in range(-2,3):
					part(g,"df9041",0,.025,j*.19,.96,.05,.167)
			"#":
				part(g,"747c90",0,.28,0,.98,.78,.94,"rock")
				part(g,"9ea7b6",.153,.47,0,.66,.58,.7,"rock")
				if i%3==0:
					part(g,"148968",0,.72,0,.84,.87,.84,"cone")
					part(g,"3eb961",0,1,0,.61,.7,.61,"cone")
			"C":
				crate = Node3D.new()
				g.add_child(crate)
				part(crate,"b55c23",0,.4,0,.78,.79,.78)
				for k in [-1,1]:
					part(crate,"ffbd64",0,.802,0,.9,.04,.106).rotation.y=k*.785
					for j in [-1,1]:
						part(crate,"faaa4d",k*.33,.408,j*.39,.098,.71,.046)
			"S":
				part(g,INK,0,.057,0,.81,.12,.81,"disk")
				part(g,MINT if s.open else "ff7318",0,.15,0,.63,.147,.63,"disk")
				part(g,WHITE,0,.23,0,.27,.025,.27,"disk")
			"D":
				for j in [-1,1]:
					part(g,INK,j*.42,.403,0,.12,.81,.156)
				for y in [.25,.55]:
					part(g,MINT if s.open else "ff205a",0,.05 if s.open else y,0,.9,.08,.08)
			"B":
				part(g,"ffb515",0,.39,0,.41,.6,.4,"disk")
				part(g,INK,0,.72,0,.22,.09,.22,"disk")
				part(g,WHITE,0,.4,0,.42,.125,.42,"disk")
				part(g,"fff48f",0,.69,0,.41,.033,.41,"disk")
			"G":
				part(g,WHITE,0,.054,0,.89,.11,.89,"disk")
				part(g,"ff5377",0,.117,0,.7,.04,.7,"disk")
				part(g,INK,-.22,.692,-.21,.056,1.23,.056)
				part(g,"ff315e",.048,1.078,-.21,.54,.393,.06)
				part(g,WHITE,.048,1.078,-.21,.143,.14,.074).rotation.z=.78
	fit()

func display(s: Dictionary, b: Dictionary={}, c="", p=0.0):
	if b.is_empty():
		b=s
	var key = s.map+str(s.open)
	if key != last:
		last = key
		build(s)
	var u = smoothstep(0.0,1.0,p)
	var wave = sin(p*PI)
	var pos = Vector2(s.pos).lerp(Vector2(b.pos),u) - Vector2.ONE*(n-1)*.5
	var v = Vector2(Game.DIR[s.d])
	if c=="!":
		pos += v*.15*wave
	var height = 1.29 if c=="J" else (.79 if c=="*" else .082)
	bot.position = Vector3(pos.x,height*wave,pos.y)
	var turn = -u if c=="L" else (u if c=="R" else 0.0)
	bot.rotation = Vector3(0,-(s.d+turn)*PI/2,.23*sin(4*p*PI) if c=="!" else 0)
	if crate:
		crate.position = Vector3(v.x,-.78 if "+" in b.map else 0,v.y)*u if c=="P" else Vector3.ZERO
