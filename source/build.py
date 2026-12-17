# 使い方: このフォルダ（source）で python3 build.py を実行すると ../chatbot.js を作り直します
import base64, os
here = os.path.dirname(os.path.abspath(__file__))
uri = 'data:image/webp;base64,' + base64.b64encode(open(os.path.join(here, 'avatar.webp'), 'rb').read()).decode()
parts = [open(os.path.join(here, 'src', '%s.js' % n), encoding='utf8').read() for n in ('head', 'data', 'engine', 'foot')]
js = ''.join(parts).replace('__AVATAR__', uri)
out = os.path.join(here, '..', 'chatbot.js')
open(out, 'w', encoding='utf8').write(js)
print('chatbot.js chars', len(js))
