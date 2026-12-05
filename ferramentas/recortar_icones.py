"""Recorta uma folha de ícones 4 x 4 do Gemini (fundo magenta) em WebP transparentes.

Uso: python ferramentas/recortar_icones.py <folha.png> <pasta_saida>
Os nomes seguem a ordem pedida ao Gemini (linha por linha).
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

NOMES = [
    'logo', 'auxiliares', 'hipotese', 'misto',
    'revisao', 'cadeado', 'chama', 'estrela',
    'facil', 'medio', 'dificil', 'trofeu',
    'formulas', 'licoes', 'praticar', 'proximo',
]
TAM = 256  # lado do PNG final


def sem_magenta(img):
    a = np.asarray(img.convert('RGB')).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    # "magentice": quanto R e B superam G
    m = np.minimum(r, b) - g
    alfa = np.clip((140 - m) * 255 / 80, 0, 255).astype(np.uint8)  # m>=140 transparente, m<=60 opaco
    # remove o tom magenta que vaza nas bordas semitransparentes
    rgb = a.copy()
    borda = alfa < 255
    excesso = np.clip(np.minimum(r, b) - g, 0, None) * (1 - alfa / 255.0)
    rgb[..., 0] = np.where(borda, np.clip(r - excesso, 0, 255), r)
    rgb[..., 2] = np.where(borda, np.clip(b - excesso, 0, 255), b)
    out = np.dstack([rgb.astype(np.uint8), alfa])
    return Image.fromarray(out, 'RGBA')


def gravar(cel, arquivo):
    caixa = cel.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox()
    if caixa:
        cel = cel.crop(caixa)
    lado = max(cel.size)
    quadro = Image.new('RGBA', (lado, lado), (0, 0, 0, 0))
    quadro.paste(cel, ((lado - cel.width) // 2, (lado - cel.height) // 2))
    quadro.resize((TAM, TAM), Image.LANCZOS).save(arquivo, 'WEBP', quality=88, method=6)


def main(folha, saida, unico=None):
    saida = Path(saida)
    saida.mkdir(parents=True, exist_ok=True)
    img = sem_magenta(Image.open(folha))
    if unico:  # imagem com um só ícone
        gravar(img, saida / f'{unico}.webp')
        print(f'{unico}.webp em {saida}')
        return
    w, h = img.size
    cw, ch = w / 4, h / 4
    for i, nome in enumerate(NOMES):
        lin, col = divmod(i, 4)
        gravar(img.crop((round(col * cw), round(lin * ch), round((col + 1) * cw), round((lin + 1) * ch))), saida / f'{nome}.webp')
    print(f'{len(NOMES)} ícones em {saida}')


if __name__ == '__main__':
    # Folha 4 x 4:  python ferramentas/recortar_icones.py folha.png pasta
    # Ícone único:  python ferramentas/recortar_icones.py icone.png pasta nome
    main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None)
