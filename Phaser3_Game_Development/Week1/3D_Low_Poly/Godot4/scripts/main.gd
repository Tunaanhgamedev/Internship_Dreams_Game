extends Control

const Game = preload("res://scripts/game.gd")
const Board = preload("res://scripts/board.gd")
const CARDS = {"F":["↑","Đi"],"L":["↶","Trái"],"R":["↷","Phải"],"J":["↟","Nhảy"],"P":["⇥","Đẩy"],"A":["⏻","Mở"]}
const INK = "193655"
const SAVE = "user://robo.cfg"
var levels = []
var best = []
var sound = true
var index = 0
var level: Dictionary
var state: Dictionary
var code = ""
var pc = 0
var active = -1
var busy = false
var error = ""
var single = false
var motion: Tween
var board = Board.new()
var frame = VBoxContainer.new()
var header = HBoxContainer.new()
var title = Label.new()
var hint = Label.new()
var stats = Label.new()
var inventory = Label.new()
var tray = ScrollContainer.new()
var bar = HBoxContainer.new()
var deck = HBoxContainer.new()
var menu_btn: Button
var audio_btn: Button
var clear_btn: Button
var play_btn: Button
var step_btn: Button
var overlay = ColorRect.new()
var dialog = VBoxContainer.new()
var player = AudioStreamPlayer.new()
var tones = {}

func style(bg: String, radius=14, shadow=0):
	var s = StyleBoxFlat.new()
	s.bg_color = Color(bg)
	s.set_corner_radius_all(radius)
	s.shadow_size = shadow
	s.shadow_offset = Vector2(0,shadow)
	s.shadow_color = Color("19365532")
	return s

func stretch(node):
	node.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	return node

func label(parent, node: Label, font_size=16, color=INK):
	parent.add_child(node)
	node.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	node.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	node.add_theme_font_size_override("font_size",font_size)
	node.add_theme_color_override("font_color",Color(color))
	return node

func button(parent, caption: String, action: Callable, bg="ffffff", fg=INK, fs=16):
	var b = Button.new()
	b.text = caption
	b.custom_minimum_size = Vector2(46,46)
	b.focus_mode = Control.FOCUS_NONE
	b.add_theme_font_size_override("font_size",fs)
	for key in ["normal","hover","pressed","disabled"]:
		var box = style(bg,13,2)
		if key=="pressed":
			box.bg_color = Color(bg).darkened(.15)
		if key=="hover":
			box.bg_color = Color(bg).lightened(.09)
		b.add_theme_stylebox_override(key,box)
	for key in ["font_color","font_hover_color","font_pressed_color","font_disabled_color"]:
		b.add_theme_color_override(key,Color(fg))
	b.pressed.connect(action)
	parent.add_child(b)
	return b

func wipe(parent):
	for child in parent.get_children():
		parent.remove_child(child)
		child.queue_free()

func _ready():
	var cfg = ConfigFile.new()
	cfg.load(SAVE)
	sound = cfg.get_value("game","sound",true)
	for i in range(12):
		var level_data = JSON.parse_string(FileAccess.get_file_as_string("res://levels/%d.json"%(i+1)))
		levels.append(level_data)
		best.append(clampi(int(cfg.get_value("stars",str(i),0)),0,3))
	add_child(player)
	var sky = TextureRect.new()
	var tex = GradientTexture2D.new()
	tex.gradient = Gradient.new()
	tex.gradient.colors = PackedColorArray([Color("76d4fc"),Color("e0ffed")])
	tex.fill_to = Vector2(0,0.65)
	sky.texture = tex
	sky.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	add_child(sky)
	sky.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(frame)
	frame.add_theme_constant_override("separation",7)
	frame.add_child(header)
	menu_btn = button(header,"☷",choose,"ffffff",INK,25)
	label(header,stretch(title),17)
	audio_btn = button(header,"♫",toggle_sound,"ffffff",INK,24)
	label(frame,hint,14)
	hint.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	hint.add_theme_stylebox_override("normal",style("ffffffdd",14))
	hint.custom_minimum_size.y = 34
	var window = SubViewportContainer.new()
	window.stretch = true
	window.size_flags_vertical = Control.SIZE_EXPAND_FILL
	frame.add_child(window)
	var viewport = SubViewport.new()
	viewport.transparent_bg = true
	viewport.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	window.add_child(viewport)
	viewport.add_child(board)
	var panel = PanelContainer.new()
	panel.add_theme_stylebox_override("panel",style("fffdf7",24))
	frame.add_child(panel)
	var pad = MarginContainer.new()
	panel.add_child(pad)
	for side in ["left","top","right","bottom"]:
		pad.add_theme_constant_override("margin_"+side,12)
	var stack = VBoxContainer.new()
	pad.add_child(stack)
	stack.add_theme_constant_override("separation",8)
	var row = HBoxContainer.new()
	stack.add_child(row)
	label(row,stretch(stats),16)
	stats.horizontal_alignment = HORIZONTAL_ALIGNMENT_LEFT
	clear_btn = button(row,"Xóa hết",reset.bind(true),"ffedf2","be3859",14)
	stack.add_child(tray)
	tray.custom_minimum_size.y = 66
	tray.add_theme_stylebox_override("panel",style("e8f0f6"))
	tray.vertical_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	tray.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_SHOW_NEVER
	tray.add_child(bar)
	bar.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	bar.add_theme_constant_override("separation",6)
	label(stack,inventory,16)
	inventory.horizontal_alignment = HORIZONTAL_ALIGNMENT_LEFT
	stack.add_child(deck)
	deck.custom_minimum_size.y = 72
	deck.add_theme_constant_override("separation",6)
	var controls = HBoxContainer.new()
	controls.add_theme_constant_override("separation",7)
	controls.custom_minimum_size.y = 56
	stack.add_child(controls)
	stretch(button(controls,"Đặt lại",reset.bind(false),"e4edf5"))
	step_btn = stretch(button(controls,"Từng bước",run.bind(true),"e4edf5"))
	play_btn = stretch(button(controls,"▶ Chạy",run.bind(false),"079866","ffffff",19))
	add_child(overlay)
	overlay.color = Color("11324eaa")
	overlay.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	var center = CenterContainer.new()
	overlay.add_child(center)
	center.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	center.add_child(dialog)
	dialog.custom_minimum_size.x = 320
	dialog.add_theme_constant_override("separation",11)
	resized.connect(layout)
	layout()
	load_level(0)

func layout():
	frame.size = Vector2(minf(600,size.x-16),size.y-24)
	frame.position = Vector2((size.x-frame.size.x)/2,10)

func save():
	var cfg = ConfigFile.new()
	cfg.set_value("game","sound",sound)
	for i in range(best.size()):
		cfg.set_value("stars",str(i),best[i])
	cfg.save(SAVE)

func tone(freq: int):
	if not sound:
		return
	if not tones.has(freq):
		var stream = AudioStreamWAV.new()
		stream.format = AudioStreamWAV.FORMAT_16_BITS
		stream.mix_rate = 22050
		var data = PackedByteArray()
		data.resize(11024)
		for i in range(5512):
			data.encode_s16(i*2,int(6000*sin(TAU*freq*i/22050.0)*exp(-i/1250.0)))
		stream.data = data
		tones[freq] = stream
	player.stream = tones[freq]
	player.play()

func toggle_sound():
	sound = not sound
	if not sound:
		player.stop()
	tone(720)
	save()
	audio_btn.text = "♫" if sound else "×"

func stars(score):
	return "★".repeat(score)+"☆".repeat(3-score)

func load_level(i):
	index = i
	level = levels[i]
	wipe(deck)
	for c in CARDS:
		var available = c in level.cards
		var b = stretch(button(deck,CARDS[c][0]+"\n"+CARDS[c][1],add_card.bind(c),paint(c) if available else "eff3f7","ffffff" if available else "849ab0",16))
		b.set_meta("available",available)
	reset(true)

func paint(c):
	return "e66a11" if c in ["P","A"] else "287be3"

func reset(clear=false):
	if motion:
		motion.kill()
	busy = false
	overlay.hide()
	pc = 0
	active = -1
	error = ""
	if clear:
		code = ""
	state = Game.initial(level)
	board.display(state)
	refresh()

func add_card(c):
	if busy:
		return
	code += c
	tone(490)
	reset()

func remove_card(i):
	if busy:
		return
	code = code.erase(i,1)
	reset()

func refresh():
	title.text = "Màn %02d   %s\n%s" % [index+1,stars(best[index]),level.name]
	audio_btn.text = "♫" if sound else "×"
	hint.text = level.hint if error.is_empty() else error
	hint.add_theme_color_override("font_color",Color(INK if error.is_empty() else "b61b3b"))
	stats.text = "Chương trình    %d / %d ★" % [code.length(),level.par]
	var total = "".join(level.grid).count("B")
	inventory.text = "Kho thẻ" + ("       %d/%d pin"%[total-state.map.count("B"),total] if total else "")
	menu_btn.disabled = busy
	for b in deck.get_children():
		b.disabled = busy or not b.get_meta("available")
	for b in [clear_btn,play_btn,step_btn]:
		b.disabled = busy or code.is_empty()
		b.modulate.a = .55 if b.disabled else 1.0
	wipe(bar)
	if code.is_empty():
		label(bar,Label.new(),15,"516a83").text = "    + Chọn thẻ bên dưới"
	for i in range(code.length()):
		var c = code[i]
		var bg = paint(c)
		if i == active:
			bg = "d83251" if error else "eba300"
		var b = button(bar,CARDS[c][0],remove_card.bind(i),bg,"ffffff",25)
		b.disabled = busy
	reveal.call_deferred()

func reveal():
	if active < 0:
		tray.scroll_horizontal = int(tray.get_h_scroll_bar().max_value)
	elif active < bar.get_child_count():
		tray.ensure_control_visible(bar.get_child(active))

func run(one):
	if busy or code.is_empty():
		return
	if error or Game.tile(state,state.pos) == "G":
		reset()
	single = one
	busy = true
	advance()

func animate(target, c, finished: Callable):
	motion = create_tween()
	var origin = state
	motion.tween_method(func(p): board.display(origin,target,c,p),0.0,1.0,.59 if c=="J" else .425)
	motion.tween_callback(finished)

func advance():
	active = pc
	var c = code[pc]
	var next = Game.step(state,c)
	if next.has("error"):
		failed(next.error)
		return
	refresh()
	animate(next,c,commit.bind(next))

func commit(next):
	tone(990 if next.map.count("B")<state.map.count("B") else 570)
	state = next
	pc += 1
	board.display(state)
	if Game.tile(state,state.pos)=="G":
		var score = 1 if "B" in state.map else (3 if pc<=level.par else 2)
		best[index] = maxi(best[index],score)
		save()
		refresh()
		tone(880)
		animate(state,"*",won.bind(score))
	elif pc==code.length():
		failed("Hết thẻ rồi! Thêm lệnh để đến cờ nhé.")
	elif single:
		stop()
	else:
		advance()

func failed(message):
	error = message
	refresh()
	tone(155)
	animate(state,"!",stop)

func stop():
	busy = false
	refresh()

func popup(caption):
	wipe(dialog)
	overlay.show()
	label(dialog,Label.new(),24,"ffffff").text = caption

func choose():
	popup("Chọn màn")
	var grid = GridContainer.new()
	grid.columns = 3
	dialog.add_child(grid)
	for i in range(levels.size()):
		var b = stretch(button(grid,"%02d\n%s"%[i+1,stars(best[i])],load_level.bind(i)))
		b.disabled = i>0 and best[i-1]==0
		if b.disabled:
			b.modulate.a=.55
	button(dialog,"Quay lại",overlay.hide)

func won(score):
	stop()
	tone(1100)
	popup("Giỏi lắm!" if index<levels.size()-1 else "Hoàn thành hành trình!")
	label(dialog,Label.new(),46,"ffca24").text = stars(score)
	label(dialog,Label.new(),18,"ffffff").text = "%d / %d thẻ" % [pc,level.par]
	if index<levels.size()-1:
		button(dialog,"Màn tiếp →",load_level.bind(index+1),"079866","ffffff",20)
	else:
		button(dialog,"Chọn màn",choose)
	button(dialog,"Chơi lại",reset.bind(false))
