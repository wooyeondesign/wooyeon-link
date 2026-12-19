# 아사이드 display()로 넘어온 2000x1500 묶음 이미지를 핀 두 장(1000x1500)으로 자른다.
# 쓰는 법: python3 split_pairs.py <출력폴더> <blob키>=<왼쪽이름>[,<오른쪽이름>] ...
#   blob키 = display 결과 파일 이름 /tmp/claude-tool-results/*/...-blob-<숫자>-<키>-<해시>.jpg 의 <키>
import glob, sys, os
from PIL import Image

out = sys.argv[1]
os.makedirs(out, exist_ok=True)
for arg in sys.argv[2:]:
    key, names = arg.split('=')
    names = names.split(',')
    f = glob.glob(f'/tmp/claude-tool-results/*/*-{key}-*.jpg')[0]
    im = Image.open(f).convert('RGB')
    assert im.size == (2000, 1500), im.size
    im.crop((0, 0, 1000, 1500)).save(f'{out}/{names[0]}.jpg', quality=93)
    if len(names) > 1 and names[1]:
        im.crop((1000, 0, 2000, 1500)).save(f'{out}/{names[1]}.jpg', quality=93)
    print('saved', names)
