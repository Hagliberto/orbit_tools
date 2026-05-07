import os

modulos = [
    {"id": "home", "nome": "Home", "cor": "#ff4757", "anim": "backInDown", "bg": "linear-gradient(135deg, #fff5f5 0%, #fff 100%)"},
    {"id": "perfil", "nome": "Perfil", "cor": "#2e86de", "anim": "fadeInLeft", "bg": "#f0f7ff"},
    {"id": "dev", "nome": "Dev", "cor": "#2ed573", "anim": "jackInTheBox", "bg": "#f6fff9"},
    {"id": "galeria", "nome": "Galeria", "cor": "#f39c12", "anim": "zoomInUp", "bg": "floralwhite"},
    {"id": "mapas", "nome": "Mapas", "cor": "#9b59b6", "anim": "bounceIn", "bg": "#faf5ff"},
    {"id": "inbox", "nome": "Inbox", "cor": "#1abc9c", "anim": "slideInRight", "bg": "#f0fffd"},
    {"id": "ajustes", "nome": "Ajustes", "cor": "#576574", "anim": "flipInX", "bg": "#f4f4f4"},
    {"id": "cloud", "nome": "Cloud", "cor": "#54a0ff", "anim": "lightSpeedInLeft", "bg": "aliceblue"},
    {"id": "likes", "nome": "Likes", "cor": "#eb4d4b", "icon": "bx-heart", "anim": "rollIn", "bg": "#fffafa"}
]

def gerar_paginas_unicas():
    base = "paginas"
    for m in modulos:
        path = os.path.join(base, f"pagina_{m['id']}")
        os.makedirs(path, exist_ok=True)
        
        # CSS com animações e fundos exclusivos para cada botão[cite: 1]
        css = f"""
:root {{ --tema: {m['cor']}; }}
body {{
    background: {m['bg']};
    color: var(--tema);
    margin: 0; height: 100vh;
    display: flex; justify-content: center; align-items: center;
    font-family: 'Segoe UI', sans-serif;
    overflow: hidden;
}}
.card {{
    text-align: center;
    padding: 50px;
    border-radius: 30px;
    background: white;
    box-shadow: 0 20px 50px {m['cor']}22;
    animation: {m['anim']} 1s cubic-bezier(0.25, 1, 0.5, 1);
}}
.main-icon {{ font-size: 100px; margin-bottom: 15px; }}
.back-btn {{
    margin-top: 25px; display: inline-block;
    padding: 12px 35px; border: 2px solid var(--tema);
    color: var(--tema); text-decoration: none; border-radius: 12px;
    font-weight: 600; transition: 0.3s;
}}
.back-btn:hover {{ background: var(--tema); color: white; transform: scale(1.05); }}

/* Keyframes exclusivos por página[cite: 1] */
@keyframes backInDown {{ 0% {{ transform: translateY(-1200px) scale(.7); opacity: .7; }} 80% {{ transform: translateY(0) scale(.7); opacity: .7; }} 100% {{ transform: scale(1); opacity: 1; }} }}
@keyframes jackInTheBox {{ 0% {{ opacity: 0; transform: scale(.1) rotate(30deg); transform-origin: center bottom; }} 50% {{ transform: rotate(-10deg); }} 70% {{ transform: rotate(3deg); }} 100% {{ opacity: 1; transform: scale(1); }} }}
@keyframes rollIn {{ 0% {{ opacity: 0; transform: translateX(-100%) rotate(-120deg); }} 100% {{ opacity: 1; transform: translateX(0) rotate(0deg); }} }}
@keyframes lightSpeedInLeft {{ 0% {{ transform: translateX(-100%) skewX(30deg); opacity: 0; }} 60% {{ transform: skewX(-20deg); opacity: 1; }} 80% {{ transform: skewX(5deg); }} 100% {{ transform: translateX(0); }} }}
@keyframes flipInX {{ 0% {{ transform: perspective(400px) rotateX(90deg); opacity: 0; }} 40% {{ transform: perspective(400px) rotateX(-20deg); }} 100% {{ opacity: 1; }} }}
"""
        # Salva os arquivos (index_id.html e style_id.css)[cite: 1]
        with open(os.path.join(path, f"index_{m['id']}.html"), "w") as f:
            f.write(f"<html><link rel='stylesheet' href='style_{m['id']}.css'><link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet'><body><div class='card'><i class='bx {m.get('icon', 'bx-star')} main-icon'></i><h1>{m['nome']}</h1><a href='../../index.html' class='back-btn'>Voltar</a></div></body></html>")
        with open(os.path.join(path, f"style_{m['id']}.css"), "w") as f:
            f.write(css)

gerar_paginas_unicas()