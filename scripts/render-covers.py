"""Render the series covers with embedded product shots using the source screenshots."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

series = Path(__file__).resolve().parents[1]
fonts = series / 'fonts'
resampling = Image.Resampling.LANCZOS
forest = '#183c30'
paper = '#faedda'
W, H = 1280, 720
titles = {
    16: ('PDF-Layouts', 'wählen'),
    17: ('Die App', 'kennenlernen'),
    18: ('Auf E-Ink', 'Bibel lesen'),
    19: ('Johannes', 'in 2 Wochen'),
    20: ('Wo war', 'ich?'),
    21: ('Einen Tag', 'verpasst?'),
    22: ('Ein Plan', 'für alle'),
}

def font(filename, size):
    return ImageFont.truetype(str(fonts / filename), size)

def framed(source, width, height, radius, kind, rotation=0, region=None):
    shot = Image.open(source).convert('RGB')
    if region:
        shot = shot.crop(region)
    shot = ImageOps.fit(shot, (width, height), method=resampling, centering=(0.5, 0.27))
    padding = 10 if kind == 'device' else 3
    result = Image.new('RGBA', (width + 2*padding, height + 2*padding))
    frame = ImageDraw.Draw(result)
    frame.rounded_rectangle((0, 0, result.width-1, result.height-1), radius=radius,
                            fill=forest if kind == 'device' else '#fbf8ee',
                            outline='#6f856c' if kind == 'device' else '#d7c9a6', width=2)
    mask = Image.new('L', shot.size)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, width-1, height-1),
                                            radius=max(radius-padding,1), fill=255)
    result.paste(shot, (padding, padding), mask)
    return result.rotate(rotation, resample=Image.Resampling.BICUBIC, expand=True)

def add_card(base, card, at):
    x,y=at
    alpha=card.getchannel('A')
    shade = Image.new('L', base.size)
    shade.paste(alpha, (x+14,y+15))
    shade=shade.filter(ImageFilter.GaussianBlur(14)).point(lambda a: round(a*.30))
    base.paste('#3f331e', (0,0,W,H), shade)
    base.paste(card,(x,y),alpha)

def render(number):
    folder = next(series.glob(f'folge-{number:02d}-*'))
    screenshot = folder / 'screenshots'
    base = ImageOps.fit(Image.open(series/'seriengrafik/paper.png').convert('RGB'),(W,H),
                        method=resampling)
    base = Image.blend(base, Image.new('RGB',(W,H),paper), 0.62)
    if number == 16:
        add_card(base,framed(screenshot/'05-lesemanuskript.png',280,410,4,'paper',-12),(926,220))
        add_card(base,framed(screenshot/'04-buchsatz.png',280,410,4,'paper',11),(701,205))
        add_card(base,framed(screenshot/'03-studienausgabe.png',300,440,5,'paper',-2),(823,249))
    elif number == 17:
        add_card(base,framed(screenshot/'01-lesen.png',215,430,32,'device',11),(715,222))
        add_card(base,framed(screenshot/'02-buch-und-kapitel.png',234,460,34,'device',-7),(940,188))
    elif number == 18:
        add_card(base,framed(screenshot/'05-lesen-eink.png',330,450,24,'device',-7),(822,186))
    elif number == 19:
        editor = screenshot / '06-gewichtet.png'
        add_card(base,framed(editor,250,295,15,'paper',-9,(1178,100,1703,712)),(810,174))
        add_card(base,framed(editor,501,244,20,'paper',5,(198,462,1138,916)),(689,363))
    elif number == 20:
        monitor = framed(screenshot/'02-eins-von-sechs.png',455,285,22,'device',
                         region=(171,365,1165,988))
        stand = ImageDraw.Draw(base)
        stand.rounded_rectangle((837,490,923,590),radius=10,fill=forest)
        stand.rounded_rectangle((761,578,999,595),radius=8,fill=forest)
        add_card(base,monitor,(628,232))
        add_card(base,framed(screenshot/'05-abschnitte.png',207,425,32,'device',-6),(961,184))
    elif number == 21:
        history = screenshot / '04-samstag.png'
        add_card(base,framed(history,340,316,22,'paper',-8,(1182,393,1701,873)),(862,165))
        add_card(base,framed(screenshot/'01-freitag.png',368,52,14,'paper',5,
                             (205,604,735,679)),(610,422))
        add_card(base,framed(history,417,125,17,'paper',5,(180,500,755,675)),(660,500))
    elif number == 22:
        summary = (196,392,1138,741)
        add_card(base,framed(screenshot/'01-plan-teilen.png',459,170,18,'paper',7,summary),(666,184))
        add_card(base,framed(screenshot/'06-neuer-plan.png',459,170,18,'paper',-5,summary),(738,414))
    draw = ImageDraw.Draw(base)
    logo = Image.open(series/'seriengrafik/akribos.png').convert('RGBA')
    logo = logo.crop(logo.getbbox())
    logo.thumbnail((232, 100), resampling)
    base.paste(logo,(70,61),logo)
    draw.polygon(((1095,0),(1214,0),(1214,155),(1155,131),(1095,155)), fill=forest)
    for x in [1104,1205]:
        draw.line((x,0,x,137),fill='#6e8269',width=1)
    draw.text((1155,27),'FOLGE',font=font('noto-sans/NotoSans-Bold.ttf',15),
              fill='#f1e4cc',anchor='mt')
    draw.text((1155,55),f'{number:02}',font=font('akribos-text-semibold.ttf',57),
              fill='#fff3dd',anchor='mt')
    size=112
    while max(draw.textlength(t,font=font('akribos-text-semibold.ttf',size))
              for t in titles[number])>610:
        size-=1
    for y, title in zip((252,252+size),titles[number],strict=True):
        draw.text((66,y),title,font=font('akribos-text-semibold.ttf',size),
                  fill=forest,anchor='lt')
    draw.line((72,610,118,610),fill='#9a763b',width=4)
    draw.text((134,610),'Bibelstudium Schritt für Schritt',
              font=font('akribos-text-regular.ttf',28),fill=forest,anchor='lm')
    base.save(folder/'youtube-thumbnail.jpg',quality=93,optimize=True,progressive=True)


def overview():
    covers = sorted(series.glob("folge-[0-9][0-9]-*/youtube-thumbnail.jpg"))
    rows = (len(covers) + 2) // 3
    sheet = Image.new("RGB", (1192, 16 + 224 * rows), "#fffaf0")
    for index, cover in enumerate(covers):
        with Image.open(cover) as image:
            shot = image.resize((384, 216), resampling)
            sheet.paste(shot, (12 + index % 3 * 392, 12 + index // 3 * 224))
    sheet.save(series / "youtube" / "thumbnail-uebersicht.jpg", quality=93, optimize=True)


if __name__ == '__main__':
    for number in titles:
        render(number)
    overview()
