{
const MAX=10;
// t: b=밝은 느낌, n=사람 없음, x=연말 느낌
const BASE=[
{id:"thaulow",ar:1.739,t:"n",ko:"녹아내리는 눈",en:"Melting Snow",y:"1887년",a:"프리츠 타울로 (노르웨이, 1847–1906)",u:"melting-snow",d:"노르웨이 화가 타울로가 파스텔로 그린 겨울 끝자락의 강가입니다. 하얀 눈 사이로 초록빛 강물이 흐르고, 수면에는 나무 그림자와 은은한 빛이 함께 어른거립니다. 타울로는 흐르는 물을 잘 그리기로 이름난 화가로, 눈이 녹아 강으로 스며드는 이 장면에서도 물결의 움직임과 맑은 공기를 섬세하게 담아냈습니다."},
{id:"engadin",ar:1.667,t:"bn",ko:"엥가딘의 겨울 햇살",en:"Winter sun in Engadin",y:"1914년",a:"페데르 묀스테드 (덴마크, 1859–1941)",u:"winter-sun-in-engadin",d:"스위스 알프스 엥가딘 계곡의 눈 덮인 개울가를 그린 작품입니다. 파란 하늘 아래 설산이 빛나고, 잔잔한 개울물에는 하늘과 나무가 거울처럼 비칩니다. 덴마크 화가 묀스테드는 맑고 밝은 겨울 풍경으로 사랑받았는데, 이 그림에서도 눈 더미의 질감과 햇살의 온기, 눈길에 남은 발자국까지 사진처럼 생생하게 표현했습니다."},
{id:"palmer",ar:1.313,t:"bn",ko:"겨울의 목가",en:"A Winter Idyll",y:"1917년경",a:"월터 론트 파머 (미국, 1854–1932)",u:"a-winter-idyll",d:"눈을 소복이 인 소나무와 숲속을 흐르는 개울을 부드러운 색조로 그린 작품입니다. 눈 위에 드리운 연보라색과 하늘색 그림자가 흰빛을 한층 포근하게 만들어 줍니다. 미국 화가 파머는 ‘눈의 화가’로 불릴 만큼 겨울 풍경을 즐겨 그렸으며, 이 작품에서도 차가운 계절 속에 깃든 고요하고 따뜻한 숲의 정취를 담아냈습니다."},
{id:"windmill",ar:1.901,t:"n",ko:"풍차가 있는 겨울 풍경",en:"Winter landscape with a windmill",y:"1912년",a:"L. A. 링 (덴마크, 1854–1933)",u:"winter-landscape-with-a-windmill",d:"눈이 녹기 시작하는 늦겨울, 덴마크의 시골 들판을 담은 작품입니다. 회색 하늘 아래 펼쳐진 넓은 들에 눈 사이로 초록 풀밭이 드러나 있고, 멀리 풍차와 하얀 농가가 작게 보입니다. 링은 덴마크 농촌의 평범한 일상과 풍경을 꾸밈없이 기록한 화가로, 이 그림에서도 계절이 바뀌는 순간을 차분하고 담백하게 옮겼습니다."},
{id:"kenzler",ar:1.515,t:"bnx",ko:"햇살 속의 겨울 풍경",en:"Winter Landscape in the Sun",y:"연도 미상",a:"카를 켄츨러 (독일, 1872–1947)",u:"winter-landscape-in-the-sun",d:"해 질 무렵의 분홍빛 햇살이 눈 덮인 들판을 물들이는 장면입니다. 주황색으로 빛나는 향나무와 짙은 초록 나무가 나란히 서서 따뜻한 대비를 이루고, 눈 사이로 흐르는 작은 개울이 화면 깊숙한 곳까지 시선을 이끕니다. 독일 화가 켄츨러는 차가운 겨울 들판에 저녁 햇살의 온기를 더해 포근한 풍경을 완성했습니다."},
{id:"moras",ar:1.421,t:"bnx",ko:"겨울 햇살",en:"Winter sun",y:"연도 미상",a:"발터 모라스 (독일, 1856–1925)",u:"winter-sun",d:"눈이 두껍게 쌓인 전나무 숲에 햇살이 스며드는 장면입니다. 나무 기둥과 눈 위로 번지는 주황빛이 푸르스름한 그늘과 어우러져 숲 전체가 환하게 빛납니다. 독일 화가 모라스는 이처럼 눈 덮인 숲에 빛이 드는 풍경으로 널리 알려졌으며, 이 작품에서도 가지마다 쌓인 눈의 무게와 그 사이를 비추는 빛을 세밀하게 그렸습니다."},
{id:"syberg",ar:1.284,t:"bn",ko:"햇살 속 눈 덮인 큰길",en:"Snow-Covered Highroad in the Sunshine",y:"1894–95년",a:"프리츠 쉬베르 (덴마크, 1862–1939)",u:"snow-covered-highroad-in-the-sunshine",d:"덴마크 시골 마을로 이어지는 눈 덮인 큰길을 그린 작품입니다. 뭉게구름이 뜬 파란 하늘 아래로 가로수와 초가지붕 집들이 늘어서 있고, 눈 위로 드리운 푸른 그림자가 맑은 겨울 오후의 햇빛을 느끼게 합니다. 쉬베르는 고향 퓐섬의 자연과 마을을 즐겨 그린 화가로, 익숙한 시골길을 따뜻한 시선으로 화면에 옮겼습니다."},
{id:"landeck-day",ar:1.459,t:"bnx",ko:"햇살 좋은 겨울날",en:"A Sunny Winter Day",y:"연도 미상",a:"프리츠 뮐러란데크 (독일, 1865–1942)",u:"a-sunny-winter-day",d:"멀리 설산과 호수가 보이는 독일 바이에른 지방의 겨울 길을 그린 작품입니다. 붉게 물든 덤불과 초록 전나무가 하얀 눈과 어우러져 화사한 색감을 이루고, 눈길에 난 발자국이 화면 안쪽으로 자연스럽게 시선을 이끕니다. 독일 화가 뮐러란데크는 햇빛이 비치는 눈 풍경을 즐겨 그렸으며, 이 그림에도 맑은 겨울날의 포근함이 담겨 있습니다."},
{id:"frost",ar:1.327,t:"n",ko:"얼음 위의 서리",en:"Hoar-Frost on Ice",y:"1901년",a:"구스타프 피에스타드 (스웨덴, 1868–1948)",u:"hoar-frost-on-ice",d:"얼어붙은 강가에 서리가 내려앉은 해 질 녘 풍경입니다. 얼음 위의 서리 알갱이와 하얗게 언 나뭇가지가 점을 찍듯 섬세하게 그려져 있고, 멀리 붉게 물든 하늘이 차가운 푸른빛과 은은한 대비를 이룹니다. 스웨덴 화가 피에스타드는 ‘눈의 거장’으로 불릴 만큼 눈과 서리를 정밀하게 관찰해 그린 것으로 잘 알려져 있습니다."},
{id:"davos",ar:1.262,t:"bnx",ko:"겨울의 다보스",en:"Davos in Winter (Davos in Snow)",y:"1923년",a:"에른스트 루트비히 키르히너 (독일, 1880–1938)",u:"davos-in-winter-davos-in-snow",d:"스위스 다보스의 눈 덮인 산과 마을을 분홍, 하늘색, 노랑 같은 강렬한 색으로 표현한 작품입니다. 교회 첨탑과 지붕, 산비탈이 실제 색에 얽매이지 않고 경쾌하게 이어져 꿈속 풍경 같은 인상을 줍니다. 독일 표현주의를 대표하는 키르히너가 다보스에 머물던 시기에 그린 것으로, 알프스의 겨울을 자신만의 색채로 새롭게 해석했습니다."},
{id:"monet",ar:1.405,t:"bn",ko:"건초더미 (눈과 햇빛의 효과)",en:"Haystacks (Effect of Snow and Sun)",y:"1891년",a:"클로드 모네 (프랑스, 1840–1926)",u:"haystacks-effect-of-snow-and-sun",d:"눈 덮인 들판에 놓인 건초더미 두 개를 겨울 햇살 아래 그린 작품입니다. 모네는 같은 건초더미를 계절과 시간에 따라 거듭 그린 ‘건초더미 연작’으로 유명하며, 이 그림은 그중 눈 내린 날의 한 장면입니다. 흰 눈 위로 번지는 연보랏빛 그림자와 분홍빛 햇살만으로 겨울의 공기와 빛이 바뀌는 순간을 부드럽게 표현했습니다."},
{id:"landeck-road",ar:1.45,t:"bnx",ko:"햇빛 드는 겨울 길",en:"A Sunny Day in Winter",y:"연도 미상",a:"프리츠 뮐러란데크 (독일, 1865–1942)",u:"a-sunny-day-in-winter",d:"나무 울타리를 따라 이어진 눈길 위로 늦은 오후의 햇살이 비치는 시골 풍경입니다. 붉게 물든 덤불과 초록 전나무, 분홍빛이 도는 눈길이 어우러져 겨울인데도 화사한 느낌을 줍니다. 뮐러란데크는 햇빛이 비치는 눈 풍경을 즐겨 그린 독일 화가로, 이 작품에서도 추위보다 햇살의 온기가 먼저 다가오는 겨울 길을 보여 줍니다."},
{id:"forest-path",ar:1.597,t:"b",ko:"햇살 비치는 눈 덮인 숲길",en:"Snowy Forest Path in Sunlight",y:"1908년",a:"페데르 묀스테드 (덴마크, 1859–1941)",u:"snowy-forest-path-in-sunlight",d:"키 큰 나무들 사이로 난 눈 덮인 숲길에 겨울 햇살이 비스듬히 들어오는 장면입니다. 나무마다 눈 위로 긴 그림자를 드리우고, 빛이 닿은 자리는 환하게 반짝입니다. 덴마크 화가 묀스테드는 햇빛을 받은 눈의 반짝임과 푸른 그림자를 사실적으로 그리는 데 뛰어났으며, 이 작품에도 조용하고 포근한 겨울 숲의 공기가 그대로 담겨 있습니다."},
{id:"lindh",ar:1.237,t:"bnx",ko:"눈 덮인 전나무",en:"Snow-covered fir trees",y:"20세기",a:"브로르 린드 (스웨덴, 1877–1941)",u:"snow-covered-fir-trees",d:"두껍게 눈을 뒤집어쓴 전나무들이 하얀 숲을 이루고 있는 장면입니다. 화면 대부분이 흰색과 옅은 회색으로 채워져 있지만, 미묘한 명암의 차이가 가지를 누르는 눈의 무게와 질감을 또렷하게 살려 줍니다. 린드는 스웨덴의 눈 덮인 숲과 자연을 즐겨 그린 풍경화가로, 이 작품에서 북유럽 겨울 숲의 깊은 고요를 담아냈습니다."},
{id:"korovin",ar:1.315,t:"b",ko:"오호티노의 겨울 풍경",en:"Winter Landscape, Okhotino",y:"1922년",a:"콘스탄틴 코로빈 (러시아, 1861–1939)",u:"winter-landscape-okhotino",d:"러시아 시골 마을 오호티노의 겨울을 빠르고 활기찬 붓질로 담아낸 작품입니다. 눈밭 위로 나무 울타리가 이어지고, 노랗게 빛나는 나무들에서 따스한 햇살이 느껴집니다. 코로빈은 러시아 인상주의를 이끈 화가로 밝은 색채와 자유로운 필치가 특징이며, 이 그림에서도 겨울을 쓸쓸함보다 생기가 넘치는 계절로 표현했습니다."},
{id:"desaegher",ar:1.327,t:"bn",ko:"페이라카바의 겨울 풍경",en:"Winter Landscape in Peïra-Cava",y:"1927년",a:"로돌프 드 사에게르 (벨기에, 1871–1941)",u:"winter-landscape-in-peira-cava",d:"프랑스 남부 니스 인근의 산간 마을 페이라카바의 눈 덮인 비탈을 그린 작품입니다. 소나무와 관목 사이로 눈이 쌓인 언덕이 경쾌한 붓질로 표현되어 있고, 푸른 눈 그림자와 초록빛 나무가 상쾌한 산속 공기를 전해 줍니다. 드 사에게르는 밝고 맑은 색감으로 계절마다 달라지는 풍경의 분위기를 담아낸 벨기에 화가입니다."},
{id:"muhlig",ar:1.317,t:"b",ko:"사냥꾼이 있는 겨울 풍경",en:"Winter Landscape with Hunters",y:"19세기",a:"후고 뮐리히 (독일, 1854–1929)",u:"winter-landscape-with-hunters",d:"햇살이 환하게 비치는 눈길 위로 사냥꾼들과 사냥개가 걸어오는 장면입니다. 밝은 하늘과 눈 위에 드리운 그림자, 붉게 물든 나무가 겨울 한낮의 청량함을 전해 줍니다. 뮐리히는 뒤셀도르프에서 활동한 독일 화가로 농촌 생활과 사냥 풍경을 생동감 있게 그렸으며, 이 작품에서도 사람과 동물, 자연이 자연스럽게 어우러집니다."},
{id:"cullen",ar:1.549,t:"n",ko:"모레의 겨울",en:"Moret, Winter",y:"1895년",a:"모리스 컬런 (캐나다, 1866–1934)",u:"moret-winter",d:"프랑스의 작은 마을 모레쉬르루앙의 겨울 강가를 그린 작품입니다. 지붕에 눈이 내려앉은 집들과 잎이 진 나무들이 강물 위로 길게 비치고, 은은한 분홍빛과 푸른 물결이 해 질 녘의 고요함을 자아냅니다. 컬런은 캐나다에 인상주의를 소개한 화가 가운데 한 명으로, 눈과 빛이 만들어 내는 색의 변화를 꾸준히 탐구했습니다."},
{id:"apol",ar:1.726,t:"n",ko:"나무 뒤로 해가 지는 겨울 풍경",en:"Winter Scene with the Sun Setting Behind Trees",y:"1880–1930년 사이",a:"루이 아폴 (네덜란드, 1850–1936)",u:"winter-scene-with-the-sun-setting-behind-trees",d:"앙상한 나무숲 너머로 붉은 해가 저물고, 눈 덮인 들판과 작은 나무다리가 어스름 속에 잠겨 있는 장면입니다. 잿빛 구름 사이로 번지는 노을빛이 차갑게 식은 대지와 대비를 이룹니다. 아폴은 헤이그 화파에 속한 네덜란드 화가로 특히 겨울 풍경화로 이름을 알렸으며, 이 그림에서도 하루가 저무는 순간의 고요함을 담아냈습니다."}
];
// 말투를 바꾸기 전 설명(앞 글자, 길이). 저장된 설명이 옛 설명 그대로면 새 설명을 씁니다.
const OLD={"thaulow":["노르웨이 화가 타울로가 파",166],"engadin":["스위스 알프스 엥가딘 계곡",181],"palmer":["눈을 소복이 인 소나무와 ",180],"windmill":["덴마크 시골 들판에 눈이 ",183],"kenzler":["해 질 무렵 분홍빛 햇살이",165],"moras":["눈이 두껍게 쌓인 전나무 ",177],"syberg":["덴마크 시골 마을로 이어지",188],"landeck-day":["멀리 설산과 호수가 보이는",172],"frost":["얼어붙은 강가에 서리가 내",197],"davos":["스위스 다보스 마을을 분홍",191],"monet":["눈 덮인 들판에 놓인 건초",196],"landeck-road":["나무 울타리를 따라 이어진",185],"forest-path":["키 큰 나무들 사이로 난 ",169],"lindh":["두껍게 눈을 뒤집어쓴 전나",157],"korovin":["러시아 시골 마을 오호티노",167],"desaegher":["프랑스 남부 니스 인근의 ",165],"muhlig":["햇살이 환하게 비치는 눈길",168],"cullen":["프랑스의 작은 마을 모레쉬",167],"apol":["앙상한 나무숲 너머로 붉은",173]};
const READY=[{"k":"winter landscape","w":"braunerova","ko":"겨울 풍경","a":"즈덴카 브라우네로바 (체코, 1858–1934)","ae":"Zdenka Braunerová","d":"노을이 붉게 번진 하늘 아래, 눈을 인 주황빛 벽의 집과 잎을 떨군 물가의 나무들을 그린 작품입니다. 지붕 너머로는 뾰족한 첨탑이 보이고, 앞마당에는 눈이 두껍게 쌓여 있습니다. 프라하에서 태어난 브라우네로바는 파리를 오가며 그림을 배웠고, 프라하 근교 로즈토키에 작업실을 두고 그 일대의 풍경과 사람들에게서 영감을 얻었습니다."},{"k":"nowy swiat on a winter day","w":"podkowinski","free":1,"ko":"겨울날의 노비시비아트 거리","a":"브와디스와프 포드코빈스키 (폴란드, 1866–1895)","ae":"Władysław Podkowiński","y":"1892년","d":"바르샤바의 노비시비아트 거리를 높은 곳에서 내려다본 겨울 풍경입니다. 눈 덮인 지붕 사이로 휘어지는 길을 따라 전차와 행인들이 오가고, 멀리 탑이 희미하게 솟아 있습니다. 바르샤바에서 태어난 포드코빈스키는 1889년 파리에 머문 뒤 인상주의 화풍을 받아들인 폴란드의 선구적인 화가로, 푸른색 위주의 가벼운 붓질로 거리의 활기를 담았습니다."},{"k":"cutting ice in the grand court winter","w":"","free":1,"ko":"겨울, 그랜드 코트의 얼음 자르기","y":"1892–1893년","d":"1893년 시카고 만국박람회의 개막을 앞둔 겨울, 행사장의 중심인 그랜드 코트의 얼어붙은 물 위에서 얼음을 잘라 내는 모습을 그린 작품입니다. 청록빛 하늘 아래 박람회를 위해 지은 흰색 건물과 아치형 다리가 길게 이어지고, 넓은 얼음판 위로 말과 일꾼들이 작게 보입니다. 화려한 행사가 열리기 전 박람회장의 한적한 겨울을 보여 줍니다."},{"k":"winter in worpswede","w":"ende","ko":"보르프스베데의 겨울","a":"한스 암 엔데 (독일, 1864–1918)","ae":"Hans am Ende","y":"1900년","d":"독일 북부의 마을 보르프스베데의 겨울을 그린 작품입니다. 완만한 눈 언덕 위에 지붕이 가파른 농가 두 채가 나란히 서 있고, 그 뒤로 잎이 진 갈색 나무들이 빽빽하게 이어집니다. 트리어에서 태어난 한스 암 엔데는 1889년 동료 화가들과 함께 이 마을에 예술인 공동체를 세운 인물로, 자신이 머물던 곳의 소박한 풍경을 화면에 담았습니다."},{"k":"winter evening in the karkonosze mountains","w":"hoffmann","ko":"카르코노셰 산맥의 겨울 저녁","a":"프란츠 호프만팔러슬레벤 (독일, 1855–1927)","ae":"Franz Hoffmann-Fallersleben","d":"체코와 폴란드의 국경을 이루는 카르코노셰 산맥의 겨울 저녁을 그린 작품입니다. 키 큰 침엽수와 붉은빛 덤불 사이로 눈길이 이어지고, 그 너머로 푸르스름한 산자락과 옅은 저녁 하늘이 보입니다. 바이마르에서 태어난 호프만팔러슬레벤은 뒤셀도르프와 바이마르에서 그림을 공부했으며, 500점이 넘는 작품을 남긴 독일의 풍경화가입니다."},{"k":"upper harlem river winter","w":"lawson","free":1,"ko":"어퍼 할렘강, 겨울","a":"어니스트 로슨 (미국, 1873–1939)","ae":"Ernest Lawson","d":"뉴욕 맨해튼 북쪽을 지나는 할렘강 상류의 겨울을 그린 작품입니다. 캐나다 핼리팩스에서 태어난 어니스트 로슨은 뉴욕과 파리에서 그림을 배웠고, 1898년 워싱턴하이츠로 옮겨 온 뒤 가까이 흐르는 할렘강을 즐겨 그렸습니다. 1908년에는 보수적인 전시 제도에 반대한 화가 모임 ‘디 에이트’에 참여했으며, 인상주의와 사실주의를 아우르는 풍경화를 남겼습니다."},{"k":"peninsula winter","w":"nicoll","free":1,"ko":"반도, 겨울","a":"아치볼드 니콜 (뉴질랜드, 1886–1953)","ae":"Archibald Nicoll","y":"1932년경","d":"눈 덮인 언덕이 이어지는 뉴질랜드의 겨울을 그린 작품으로, 크라이스트처치에서 가까운 아카로아의 언덕으로 추정됩니다. 미리 그려 둔 스케치를 바탕으로 크라이스트처치의 작업실에서 완성한 것으로 보입니다. 아치볼드 니콜은 풍경화와 초상화로 이름난 캔터베리 화파의 주요 화가로, 캔터베리 대학 미술학교를 이끌며 여러 세대의 화가를 가르쳤습니다."}];
const $=i=>document.getElementById(i),el=(t,p,...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const FILT=[["all","전체"],["in","고른 그림"],["b","밝은 느낌"],["n","사람 없음"],["x","연말 느낌"],["fresh","안 쓴 그림"],["mine","직접 추가"]];
let extra=[],works=[],ids=[],server=[],months=new Map(),month="",year=0,filter="all",ready=false,local=false,sel=null,cur=null,edit=null,at=0;
let db=null,assets=null,downloads=null,saving=false,dirty=false,busy=false;
const get=id=>works.find(w=>w.id===id);
const thumb=w=>w.blob?UP(w.blob,true):w.remote||IMG("thumb",w.id),full=w=>w.blob?UP(w.blob):w.remote||IMG("img",w.id);
const src=w=>w.u?`https://artvee.com/dl/${w.u}/`:/^https:\/\//.test(w.src||"")?w.src:"";
const tabs=new Map(); // 하위 탭 정보: 이름, 삭제 여부
const tname=k=>tabs.get(k)?.name||`${k.slice(8)}차`;
const mname=k=>`${k.slice(2,4)}년 ${+k.slice(5,7)}월 ${tname(k)}`;
const subs=m=>[1,2,3,4,5,6,7,8,9].map(c=>`${m}-${c}`).filter(k=>tabs.get(k)?.gone?false:+k.slice(8)<3||tabs.has(k));
const usedIn=(id,but=month)=>[...months].filter(([k,v])=>k!==but&&v.includes(id)).map(([k])=>k).sort();
const usedText=l=>l.length>2?`${l.slice(-2).map(mname).join(", ")} 외 ${l.length-2}번 사용`:l.map(mname).join(", ")+"에 사용";
const needs=w=>w.remote&&!w.blob;
const picked=()=>ids.map(get).filter(Boolean);
const line=w=>who(w);
function merge(){
  const m=new Map(BASE.map(w=>[w.id,w]));
  for(const e of extra)if(m.has(e.id)){const b=m.get(e.id),o=OLD[e.id];m.set(e.id,{...b,...e,...(o&&e.d?.length===o[1]&&e.d.startsWith(o[0])?{d:b.d}:{})})}
    else if(/^[0-9a-z]{32}$/i.test(e.blob||"")||/^https:\/\/([\w-]+\.)*artvee\.com\//.test(e.remote||""))m.set(e.id,{ar:1.4,t:"",...e,mine:true});
  works=[...m.values()];
}
let tm;function toast(msg,act,fn){$("tmsg").textContent=msg;$("tact").hidden=!act;$("tact").textContent=act||"";$("tact").onclick=()=>{$("toast").hidden=true;fn()};$("toast").hidden=false;clearTimeout(tm);tm=setTimeout(()=>$("toast").hidden=true,act?7000:4000)}
const say=t=>$("state").textContent=t;

function wall(){
  const q=$("q").value.trim().toLowerCase();
  const list=works.filter(w=>(filter==="all"||(filter==="in"?ids.includes(w.id):filter==="mine"?w.mine:filter==="fresh"?!usedIn(w.id,"").length:(w.t||"").includes(filter)))&&(!q||[w.ko,w.en,w.a].join(" ").toLowerCase().includes(q)));
  $("wall").replaceChildren(...list.map(w=>{
    const img=el("img",{src:thumb(w),alt:"",loading:"lazy"}),look=el("button",{className:"look",onclick:()=>info(w.id)},img);
    look.setAttribute("aria-label",w.ko+" 크게 보기");
    const pick=el("button",{className:"pick",onclick:()=>toggle(w.id)});
    const c=el("article",{className:"work"},el("div",{className:"pic"},look,pick,el("div",{className:"tag"})),el("h2",{textContent:w.ko}),el("p",{textContent:line(w)}));
    c.dataset.id=w.id;c.style.setProperty("--ar",Math.min(2.4,Math.max(.6,+w.ar||1.4)));return c}));
  $("none").hidden=!!list.length;marks();
}
function marks(){
  for(const c of $("wall").children){const i=ids.indexOf(c.dataset.id),b=c.querySelector(".pick"),w=get(c.dataset.id);c.classList.toggle("on",i>=0);b.textContent=i<0?"고르기":`${i+1}번으로 고름`;b.disabled=!ready;const u=usedIn(c.dataset.id);c.querySelector(".tag").replaceChildren(...(u.length?[el("span",{className:"used",textContent:usedText(u)})]:[]),...(w&&needs(w)?[el("span",{textContent:"원본 필요"})]:[]));b.setAttribute("aria-pressed",i>=0);b.setAttribute("aria-label",`${w?.ko} ${i<0?"고르기":"빼기"}`)}
}
function chips(){$("chips").replaceChildren(...FILT.filter(([k])=>k!=="mine"||works.some(w=>w.mine)).map(([k,n])=>{const b=el("button",{textContent:n,onclick:()=>{filter=k;chips();wall();$("chips").querySelector("[aria-pressed=true]")?.focus()}});b.setAttribute("aria-pressed",k===filter);return b}))}
let drag=null,held=false;
const later2=()=>queueMicrotask(()=>notice());
function tray(){
  if(drag){held=true;return} // 끄는 중에 다시 그리면 끌기가 끊깁니다.
  const f=document.activeElement?.dataset?.slot,fo=document.activeElement?.dataset?.off,fm=document.activeElement?.dataset?.step;
  if(!ids.includes(sel))sel=null;
  const n=ids.length;$("tip").textContent=n>1?"◀ ▶를 누르거나 그림을 끌어서 순서를 바꿀 수 있어요":n?"":"그림을 고르면 여기에 순서대로 들어가요";$("count").textContent=`${mname(month)} · ${n} / ${MAX}점`;
  $("strip").replaceChildren(...Array.from({length:Math.max(MAX,n)},(_,i)=>{
    const w=get(ids[i]),num=el("span",{textContent:i+1});
    const drop=li=>{li.ondragover=e=>{if(!drag)return;e.preventDefault();const from=ids.indexOf(drag);if(from!==i)li.classList.add("over",from<i?"after":"before")};li.ondragleave=()=>li.classList.remove("over","after","before");
      li.ondrop=e=>{e.preventDefault();li.classList.remove("over","after","before");const id=drag;drag=null;held=false;if(id&&id!==ids[i]&&ids.includes(id))shift(id,Math.min(i,ids.length-1));else tray()};return li};
    if(!w)return drop(el("li",{className:"empty"},num));
    const b=el("button",{draggable:true,title:"끌어서 순서 바꾸기",onclick:()=>{sel=sel===w.id?null:w.id;tray()}},el("img",{src:thumb(w),alt:"",draggable:false}));
    b.dataset.slot=w.id;b.setAttribute("aria-label",`${i+1}번 ${w.ko}`);b.setAttribute("aria-pressed",sel===w.id);
    const off=el("button",{type:"button",className:"out1",title:"빼기",onclick:()=>{const i=ids.indexOf(w.id);toggle(w.id);const l=$("strip").querySelectorAll(".out1");l[Math.min(i,l.length-1)]?.focus()}},el("i",{textContent:"×"}));off.dataset.off=w.id;off.setAttribute("aria-label",`${i+1}번 ${w.ko} 빼기`);
    const step=(d,t)=>{const s=el("button",{type:"button",className:"step "+(d<0?"prev":"next"),title:t,onclick:()=>shift(w.id,ids.indexOf(w.id)+d)},el("i",{textContent:d<0?"◀":"▶"}));s.dataset.step=d+w.id;s.setAttribute("aria-label",`${i+1}번 ${w.ko} ${t}`);return s};
    const li=drop(el("li",{},b,num,...(i>0?[step(-1,"앞으로 옮기기")]:[]),...(i<n-1?[step(1,"뒤로 옮기기")]:[]),off));
    b.ondragstart=e=>{drag=w.id;e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",w.id)};
    b.ondragend=()=>{drag=null;if(held){held=false;tray()}};
    return li}));
  if(fo)$("strip").querySelector(`[data-off="${CSS.escape(fo)}"]`)?.focus();
  if(fm){const id=fm.replace(/^-?1/,""),q=d=>$("strip").querySelector(`[data-step="${CSS.escape(d+id)}"]`);(q(fm[0]==="-"?-1:1)||q(fm[0]==="-"?1:-1))?.focus()}
  if(f)$("strip").querySelector(`[data-slot="${CSS.escape(f)}"]`)?.focus();
  const i=ids.indexOf(sel);$("move").hidden=i<0;
  if(i>=0){$("mname").textContent=`${i+1}. ${get(sel)?.ko||""}`;$("fwd").disabled=i===0;$("back").disabled=i===n-1}
  $("allout").hidden=!n;$("play").disabled=!picked().length;$("zip").disabled=busy||!picked().length;later2();
}
new ResizeObserver(()=>document.body.style.setProperty("--tray",$("tray").offsetHeight+28+"px")).observe($("tray"));
function apply(next){ids=next;months.set(month,[...ids]);side();results();filter==="in"?wall():marks();tray();if(cur)infoBtn();save();wake();auto()}
function toggle(id){
  if(!ready)return;
  if(ids.includes(id)){const at=month,old=ids,ko=get(id)?.ko;apply(ids.filter(x=>x!==id));toast(`「${ko}」을(를) 뺐어요.`,"되돌리기",()=>{if(month===at&&!ids.includes(id)&&ids.length<MAX){const n=[...ids];n.splice(old.indexOf(id),0,id);apply(n)}})}
  else if(ids.length>=MAX)toast("이미 10점을 다 골랐어요. 하나를 빼면 넣을 수 있어요.");
  else{apply([...ids,id]);const u=usedIn(id);if(u.length)toast(`이 그림은 ${usedText(u)}했어요.`.replace("사용했어요","이미 썼어요"),"빼기",()=>{if(ids.includes(id))apply(ids.filter(x=>x!==id))})}
}
$("allout").onclick=()=>{if(!ready||!ids.length)return;const at=month,old=[...ids];apply([]);toast(`${mname(at)}에서 고른 ${old.length}점을 모두 뺐어요.`,"되돌리기",()=>{const back=l=>[...old,...l.filter(x=>!old.includes(x))].slice(0,MAX);if(month===at)apply(back(ids));else{months.set(at,back(months.get(at)||[]));put(at);side();results()}})};
function shift(id,to){const n=ids.filter(x=>x!==id);n.splice(to,0,id);apply(n)}
let chain=Promise.resolve(),lastMonths=[];
const wait=new Map();
function readMonths(){for(const d of lastMonths)if(!wait.has(d.id)&&/^\d{4}-\d\d-[1-9]$/.test(d.id)&&Array.isArray(d.data()?.ids)){const v=d.data();months.set(d.id,v.gone?[]:v.ids.filter(x=>typeof x==="string"));tabs.set(d.id,{...(typeof v.name==="string"&&v.name?{name:v.name.slice(0,20)}:{}),...(v.gone?{gone:true}:{})})}}
function pull(){
  const look=()=>JSON.stringify([[...months].sort(),[...tabs].sort()]),old=look();readMonths();if(old===look())return;
  if(tabs.get(month)?.gone){const l=subs(month.slice(0,7));return go(l.findLast(num)||l[0])}
  if(JSON.stringify(ids)!==JSON.stringify(months.get(month)||[])){ids=[...(months.get(month)||[])];sel=null}
  side();wall();tray();results();board();auto()}
function save(){
  if(local){say("이 화면에서만 유지돼요");return}
  put(month);
}
function put(k){
  const v=[...(months.get(k)||[])],t={...tabs.get(k)},from=STORE.base("months/"+k);say("저장 중");wait.set(k,(wait.get(k)||0)+1);
  chain=chain.then(()=>db.doc("months/"+k).set({ids:v,...t,updatedAt:new Date().toISOString()},from)).then(()=>true,e=>{say("저장하지 못했어요");toast(e?.code==="conflict"?"다른 컴퓨터에서 먼저 바꿔서 최신 내용을 불러왔어요. 다시 골라 주세요.":"저장하지 못했어요. 인터넷 연결을 확인하고 다시 해 주세요.");return false}).then(ok=>{const n=wait.get(k)-1;if(n)wait.set(k,n);else wait.delete(k);if(ok&&!wait.size)say("저장됨");pull()});
}
const num=k=>(months.get(k)||[]).filter(get).length;
function ask2(title,text,ok,val,fn){$("qt").textContent=title;$("qp").textContent=text;$("qp").hidden=!text;$("qok").textContent=ok;$("qi").hidden=val===null;$("qi").value=val||"";$("qf").onsubmit=e=>{e.preventDefault();const v=$("qi").value.trim();if(val!==null&&!v)return;$("ask").close();fn(v)};$("ask").showModal();if(val!==null)$("qi").select()}
$("qno").onclick=()=>$("ask").close();
function rename(k){ask2("하위 탭 이름 바꾸기","","저장",tname(k),v=>{tabs.set(k,{...tabs.get(k),name:v});put(k);side();wall();tray();results();board()})}
function remove(k){const n=num(k);ask2(`‘${mname(k)}’ 탭을 삭제할까요?`,n?`여기에 고른 ${n}점의 사용 기록도 지워져서 중복 표시에 나오지 않아요. 그림은 후보에 그대로 남아요.`:"","삭제",null,()=>{
  tabs.set(k,{gone:true});months.set(k,[]);put(k);const l=subs(k.slice(0,7));go(l.findLast(num)||l[0])})}
function addTab(m){const c=[1,2,3,4,5,6,7,8,9].find(c=>!subs(m).includes(`${m}-${c}`));if(!c)return toast("하위 탭은 한 달에 9개까지 만들 수 있어요.");const k=`${m}-${c}`;tabs.set(k,{});months.set(k,[]);put(k);go(k)}
function side(){
  $("yname").textContent=`${String(year).slice(2)}년`;const L=$("mlist"),f=L.contains(document.activeElement)?document.activeElement.dataset.k:"";
  const btn=(k,cls,name,note,fn)=>{const b=el("button",{className:cls,onclick:fn},el("span",{textContent:name}),el("small",{textContent:note}));b.dataset.k=k;return b};
  const out=[];
  for(let i=1;i<=12;i++){const m=`${year}-${String(i).padStart(2,"0")}`,ks=subs(m),t=ks.reduce((s,k)=>s+num(k),0),open=month.startsWith(m);
    const b=btn(m,(t?"has":"")+(open?" open":""),`${i}월`,t?`${t}점`:"비어 있음",()=>go(ks.findLast(k=>num(k))||ks[0]));b.setAttribute("aria-expanded",open);out.push(b);
    if(!open)continue;
    ks.forEach(k=>{const n=num(k),s=btn(k,"sub"+(n?" has":""),tname(k),n?`${n}점`:"비어 있음",()=>go(k));s.title=tname(k);s.setAttribute("aria-current",k===month);out.push(s);
      if(k!==month)return;
      const r=[btn("rn","","이름 변경","",()=>rename(k))];if(ks.length>1)r.push(btn("rm","","삭제","",()=>remove(k)));out.push(el("div",{className:"row"},...r))});
    out.push(btn("p3","plus","+ 하위 탭 추가","",()=>addTab(m)));
  }
  L.replaceChildren(...out);if(f)L.querySelector(`[data-k="${f}"]`)?.focus();
}
function go(k){month=k;year=+k.slice(0,4);ids=[...(months.get(k)||[])];sel=null;try{localStorage.setItem("sebang-period",k)}catch{}side();wall();tray();results();board();
  const c=$("mlist").querySelector("[aria-current=true]"),l=$("mlist"),m=$("months");if(l.scrollWidth>l.clientWidth)l.scrollLeft=c.offsetLeft-l.offsetLeft-90;
  const d=c.getBoundingClientRect(),p=m.getBoundingClientRect();if(d.bottom+44>p.bottom)m.scrollTop+=d.bottom+44-p.bottom;auto()}
$("yprev").onclick=()=>{year--;side()};$("ynext").onclick=()=>{year++;side()};
$("bkout").onclick=async()=>{try{await downloads.save({filename:`세방_사이니지_백업_${new Date().toLocaleDateString("sv")}.zip`,data:await STORE.out()});toast("기록을 파일로 저장했어요.")}catch{toast("백업하지 못했어요.")}};
$("bkin").onclick=()=>$("bkfile").click();
$("bkfile").onchange=()=>{const f=$("bkfile").files[0];$("bkfile").value="";if(f)toast(/그림추가/.test(f.name)?"파일에 든 그림을 정해진 탭에 더해요. 지금 있는 기록은 바뀌지 않아요.":/요청일정/.test(f.name)?"파일에 있는 요청을 이 달력에 더해요. 같은 요청은 파일 내용으로 바뀌어요.":"불러오면 백업에 있는 달의 기록과 요청이 백업 내용으로 바뀌어요.","불러오기",async()=>{try{await STORE.in(f);location.reload()}catch(e){toast(e?.code==="many"?"그 탭에 이미 고른 그림이 있어서 10점이 넘어요. 탭을 비우고 다시 불러와 주세요.":["offline","server","store","full","too_large","bad","conflict","tabs"].includes(e?.code)?"서버에 저장하지 못했어요. 잠시 뒤에 다시 불러와 주세요.":"이 사이트에서 읽을 수 있는 파일이 아니에요. 새로고침(F5)한 뒤에도 같으면 파일을 확인해 주세요.")}})};

// ---- Artvee 검색
const KO={겨울:"winter",봄:"spring",여름:"summer",가을:"autumn",풍경:"landscape",풍경화:"landscape",눈:"snow",설경:"snow landscape",바다:"sea",해변:"beach",강:"river",호수:"lake",산:"mountain",숲:"forest",나무:"trees",꽃:"flowers",장미:"roses",해바라기:"sunflowers",정원:"garden",벚꽃:"cherry blossom",단풍:"autumn trees",노을:"sunset",일몰:"sunset",일출:"sunrise",아침:"morning",저녁:"evening",밤:"night",달:"moon",달빛:"moonlight",하늘:"sky",구름:"clouds",비:"rain",도시:"city",거리:"street",마을:"village",시골:"countryside",항구:"harbour",배:"boat",다리:"bridge",풍차:"windmill",들판:"field",밀밭:"wheat field",농가:"farm",정물:"still life",정물화:"still life",과일:"fruit",새:"birds",말:"horse",고양이:"cat",개:"dog",크리스마스:"christmas",산타:"santa claus",연말:"christmas",새해:"new year",햇살:"sunlight",햇빛:"sunlight",추상:"abstract",추상화:"abstract",포스터:"poster",파리:"paris",베네치아:"venice",일본:"japan",모네:"Claude Monet",고흐:"Vincent van Gogh",반고흐:"Vincent van Gogh",르누아르:"Renoir",세잔:"Cezanne",클림트:"Klimt",뭉크:"Munch",고갱:"Gauguin",마네:"Manet",피사로:"Pissarro",시슬레:"Sisley",드가:"Degas",쇠라:"Seurat",시냐크:"Signac",터너:"Turner",칸딘스키:"Kandinsky",클레:"Paul Klee",몬드리안:"Mondrian",호쿠사이:"Hokusai",히로시게:"Hiroshige",키르히너:"Kirchner",묀스테드:"Mønsted",타울로:"Thaulow",파머:"Walter Launt Palmer",쉬베르:"Syberg",모라스:"Walter Moras",컬런:"Maurice Cullen",코로빈:"Korovin"};
function english(q){const left=[],out=q.replace(/반\s+고흐/g,"고흐").split(/\s+/).filter(Boolean).map(t=>{if(!/[가-힣]/.test(t))return t;const k=KO[t]||KO[t.replace(/(의|에|이|가|은|는|을|를)$/,"")];if(!k)left.push(t);return k||""}).filter(Boolean);return{q:out.join(" "),left}}
const slugOf=u=>{const m=/^(?:https?:\/\/(?:www\.)?artvee\.com)?\/dl\/([\w%.-]+)\/?(?:[?#].*)?$/i.exec((u||"").trim());return m?m[1].toLowerCase():""};
const plain=s=>new DOMParser().parseFromString(String(s??""),"text/html").body.textContent.trim();
const norm=t=>(t||"").toLowerCase().replace(/\([^)]*\)/g,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();
const pic=u=>{try{const x=new URL(u,"https://artvee.com/");x.protocol="https:";return u&&/(^|\.)artvee\.com$/.test(x.hostname)&&x.pathname.length>1?x.href:""}catch{return""}};
// 검색 응답에 든 그림 주소들을 작은 것부터 모읍니다. 앞의 주소가 안 열리면 다음 주소를 씁니다.
const pics=l=>{const a=l.flat().map(pic).filter(Boolean);for(const u of[...a]){const m=/\/(\d+[a-z]*ld)(?:-\d+x\d+)?\.jpe?g$/i.exec(new URL(u).pathname);if(m)a.push(`https://mdl.artvee.com/ft/${m[1]}.jpg`)}return[...new Set(a)]};
const sizes=m=>Object.values(m?.media_details?.sizes||{}).filter(s=>s?.width>=300&&s.width<=1300).sort((a,b)=>a.width-b.width).map(s=>s.source_url);
function item(slug,title,img,a,ar){title=plain(title);const y=/\(([^)]*\d{3,4}[^)]*)\)\s*$/.exec(title);return{slug,en:y?title.slice(0,y.index).trim():title,y:y?y[1]:"",imgs:pics([img]),a:(a||"").trim(),ar:ar||1.4,auto:!ar}}
// 붙여넣은 Artvee 화면(HTML)에서 그림 목록을 읽습니다.
function parse(html){
  const d=new DOMParser().parseFromString(html,"text/html"),by=new Map();let last=null,lastImg=null;
  for(const n of d.body.querySelectorAll("img,a")){
    if(n.tagName==="IMG"){if(/mdl\.artvee\.com\/ft\//.test(n.getAttribute("src")||""))lastImg=n;continue}
    const h=n.getAttribute("href")||"",s=slugOf(h);
    if(s){if(lastImg&&!by.has(s)&&n.textContent.trim()){const w=parseInt(lastImg.getAttribute("width")),t=parseInt(lastImg.getAttribute("height"));by.set(s,last=item(s,n.textContent,lastImg.getAttribute("src"),"",w&&t?w/t:0));lastImg=null}
      else if(!by.has(s)&&n.textContent.trim())by.set(s,last=item(s,n.textContent))}
    else if(last&&!last.a&&/\/artist\//.test(h)){const after=n.nextSibling?.nodeType===3?n.nextSibling.textContent:"";last.a=(n.textContent.trim()+" "+(/^\s*\([^)]*\)/.exec(after)?.[0].trim()||"")).trim()}
  }
  return[...by.values()];
}
async function json(path,stop,any){const c=new AbortController();let late=false;const t=setTimeout(()=>{late=true;c.abort()},WAIT),off=()=>c.abort();stop?.addEventListener("abort",off);
  try{const r=await fetch("https://artvee.com/wp-json/"+path,{signal:c.signal,credentials:"same-origin"});if(!r.ok)throw Error(r.status);const j=await r.json();if(!any&&!Array.isArray(j))throw Error("shape");j.total=+r.headers.get("X-WP-Total")||0;return j}
  catch(e){throw late?Error("late"):e}finally{clearTimeout(t);stop?.removeEventListener("abort",off)}}
const WAIT=30000;
const PER=60,CATS=[["","전체"],["landscape","풍경"],["figurative","인물"],["still-life","정물"],["nature","자연"],["abstract","추상"],["illustration","일러스트"],["posters","포스터"],["drawings","드로잉"],["religion","종교"],["mythology","신화"]];
// Artvee는 분류 목록을 바깥 페이지에 내주지 않아서, 분류마다 제목에 자주 나오는 낱말로 나눠 찾아 합칩니다.
const WORDS={landscape:["landscape","view","river","forest","mountains"],figurative:["portrait","woman","girl","children","figures"],"still-life":["still life","vase","fruit","bouquet","roses"],nature:["birds","flowers","trees","animals","butterflies"],abstract:["abstract","composition","abstraction","improvisation"],illustration:["illustration","fairy","costume","cover"],posters:["poster","exposition","theatre","advertisement"],drawings:["drawing","study","sketch","design for"],religion:["madonna","christ","saint","virgin","angel"],mythology:["venus","apollo","diana","nymph","cupid"]};
// 결과: {list, n: 받은 개수, total: 전체 개수(모르면 0)}
const via=new Map();
async function ask(q,page,per,stop){
  const e=`&search=${encodeURIComponent(q)}`,pack=(l,f,v)=>{via.set(q,v);return{list:l.map(f).filter(x=>x.slug),n:l.length,total:l.total,more:l.total?page*per<l.total:l.length>0}};
  try{return pack(await json(`wp/v2/product/?per_page=${per}&page=${page}&_embed=wp:featuredmedia${e}`,stop),read,"wp")}
  catch(err){if(err.message==="400"&&page>1)return{list:[],n:0,total:0,more:false};if(via.get(q)==="wp"||!/^(40[0145]|shape)$/.test(err.message))throw err;
    return pack(await json(`wc/store/products/?per_page=${per}&page=${page}${e}`,stop),p=>{const x=item(slugOf(p.permalink),p.name,[p.images?.[0]?.thumbnail,p.images?.[0]?.src]);x.big=pic(p.images?.[0]?.src);return x},"wc")}
}
// 작가 페이지로 가는 링크나 작가 항목이 응답 어디에든 있으면 그 이름을 씁니다.
const bySlugName=s=>decodeURIComponent(s).replace(/-\d+$/,"").split("-").map(x=>x&&x[0].toUpperCase()+x.slice(1)).join(" ");
const isAr=(...s)=>s.some(x=>/artist|painter|brand|author|maker/i.test(x||""));
let attrs=null,taxes=null;
// 그림 한 점의 작가를 Artvee가 공개한 자료에서 찾습니다. why에는 어디까지 확인했는지 남깁니다.
async function whoIs(slug,why){
  const q=`slug=${encodeURIComponent(slug)}`,out={a:"",tx:"",y:"",big:"",ok:false},go=async(n,f)=>{if(out.a&&!ANON.test(out.a))return;try{const r=await f();why.push(n+": "+(r||"없음"))}catch(e){why.push(n+": 실패 "+(e.message||e));out.bad=true}await rest(250)},
    named=t=>{const n=plain(t?.name),d=/\([^()]*\d{4}[^()]*\)/.exec(plain(t?.description))?.[0]||"";return n?n+(d&&!n.includes(d)?" "+d:""):""};
  let id=0;
  await go("그림 정보",async()=>{const p=(await json(`wp/v2/product/?${q}&_embed=1`))[0];if(!p)return"";id=p.id;const x=read(p);out.ok=true;out.tx=x.tx;out.y=x.y;out.big=x.big;if(x.a)out.a=x.a;return x.a||"작가 없음 ["+Object.keys(p).join(" ")+"] ["+[].concat(Object.values(p.class_list||{})).join(" ")+"]"});
  await go("상품 정보",async()=>{const p=(await json(`wc/store/products/?${q}`))[0];if(!p)return"";id=id||p.id;out.ok=true;const a=inside(p);if(a)out.a=a;return a||"작가 없음 ["+(p.attributes||[]).map(x=>x.name||x.taxonomy).join(", ")+"]"});
  await go("작가 항목",async()=>{if(!id)return"";attrs||=await json("wc/store/products/attributes");const l=attrs.filter(x=>isAr(x.name,x.taxonomy));
    for(const t of l){const c=await json(`wc/store/products/collection-data?include=${id}&calculate_attribute_counts[0][taxonomy]=${encodeURIComponent(t.taxonomy)}&calculate_attribute_counts[0][query_type]=and`,null,true),n=(c.attribute_counts||[]).filter(x=>x.count>0);if(n.length!==1)continue;
      const k=(await json(`wc/store/products/attributes/${t.id}/terms?include=${n[0].term}`)).find(x=>x.id===n[0].term);if(k)return out.a=named(k)}
    return"작가 없음 ["+attrs.map(x=>x.taxonomy||x.name).join(", ")+"]"});
  await go("작가 분류",async()=>{if(!id)return"";taxes||=Object.entries(await json("wp/v2/taxonomies",null,true));const l=taxes.filter(([k,x])=>isAr(k,x?.name,x?.rest_base));
    for(const[k,x]of l){const t=await json(`${x.rest_namespace||"wp/v2"}/${x.rest_base||k}?post=${id}`);if(t.length===1)return out.a=named(t[0])}
    return"작가 없음 ["+taxes.map(x=>x[0]).join(", ")+"]"});
  return out}
function inside(p){
  const at=(p.attributes||[]);if(Array.isArray(at)){const a=at.find(x=>isAr(x?.name,x?.taxonomy))?.terms?.[0]?.name;if(a)return plain(a)}
  const b=[].concat(p.brands||[])[0]?.name;if(b)return plain(b);
  const html=[p.content?.rendered,p.excerpt?.rendered,p.description,p.short_description].filter(x=>typeof x==="string").join(" "),a=artistIn(html);if(a)return a;
  const m=/artvee\.com\\?\/artist\\?\/([a-z0-9%-]+)/i.exec(JSON.stringify({...p,_links:0}));return m?bySlugName(m[1]):""}
// 작가 링크의 글자와 바로 뒤 괄호(나라, 연도)를 함께 읽습니다.
function artistIn(html){const d=new DOMParser().parseFromString(html||"","text/html"),l=[...d.querySelectorAll('a[href*="/artist/"]')].filter(a=>/\/artist\/[^/?#]+/.test(a.getAttribute("href"))&&a.textContent.trim()),h1=d.querySelector("h1"),a=h1&&l.find(a=>h1.compareDocumentPosition(a)&4)||l[0];if(!a)return"";
  const n=a.nextSibling?.nodeType===3?a.nextSibling.textContent:"";return(a.textContent.trim()+" "+(/^\s*\([^)]*\)/.exec(n)?.[0].trim()||"")).trim()}
// 응답에 작가 분류나 설명 글이 있으면 함께 읽습니다.
function read(p){const m=p._embedded?.["wp:featuredmedia"]?.[0],terms=(p._embedded?.["wp:term"]||[]).flat(),ar=terms.find(t=>/artist|brand/.test(t?.taxonomy||""))||terms.find(t=>/\/artist\//.test(t?.link||"")),cl=(Array.isArray(p.class_list)?p.class_list:Object.values(p.class_list||{})).map(c=>/^[a-z_]*?(?:artist|brand|painter)s?-(.*[a-z].*)$/.exec(c)?.[1]).find(Boolean);
  const x=item(slugOf(p.link),p.title?.rendered,[sizes(m),m?.source_url,m?.guid?.rendered].flat(),ar?plain(ar.name):cl?cl.replace(/-\d+$/,"").split("-").map(s=>s[0]?.toUpperCase()+s.slice(1)).join(" "):inside(p),m?.media_details?.width/m?.media_details?.height);
  x.big=pic(m?.source_url);x.tx=[p.excerpt?.rendered,p.content?.rendered].map(plain).sort((a,b)=>b.length-a.length)[0].slice(0,3000);return x}
// 한 번 받은 답은 이 화면을 닫을 때까지 다시 요청하지 않습니다.
const kept=new Map();
async function get2(j,stop){const k=[j.q,j.page,j.per].join("|");if(kept.has(k))return{...kept.get(k),had:true};const r=await ask(j.q,j.page,j.per,stop);if(kept.size>300)kept.clear();kept.set(k,r);return r}
const near=(q,c)=>{const re=new RegExp(`(^|[^a-z])(${WORDS[c].map(w=>w.replace(/s$/,"")).join("|")})`,"i"),out=new Map();for(const[k,r]of kept)if(k.startsWith(q+"|"))for(const x of r.list)if(re.test(x.en))out.set(x.slug,x);return[...out.values()]};
let found=[],asked="",cat="",askedCat="",total=0,more=false,asking=0;
let bySlug=new Map(),byName=new Map(),indexed=null;
function index(){if(indexed===works)return;indexed=works;bySlug=new Map();byName=new Map();for(const w of works){if(w.u&&!bySlug.has(w.u))bySlug.set(w.u,w);const n=norm(w.en);if(n&&!byName.has(n))byName.set(n,w)}}
function dup(r){
  index();let w=bySlug.get(r.slug),same=true;
  if(!w){r.n??=norm(r.en);w=r.n&&byName.get(r.n);same=false}
  return w?{w,same,used:usedIn(w.id,"")}:null;
}
function results(from=0){
  if($("aview").hidden)return;
  // 바뀐 카드만 다시 그려서 결과가 수천 점이어도 느려지지 않게 합니다.
  const cards=found.slice(from).map(r=>{
    const d=dup(r),sig=[ready,month,d&&[d.w.id,d.same,usedText(d.used),ids.includes(d.w.id)]].join("|");if(r.card&&r.sig===sig)return r.card;r.sig=sig;
    const box=el("div",{className:"pic"}),link=el("a",{className:"look",href:`https://artvee.com/dl/${r.slug}/`,target:"_blank",rel:"noopener"});
    link.setAttribute("aria-label",r.en+" Artvee에서 보기");const miss=()=>link.replaceChildren(el("span",{className:"miss",textContent:"눌러서 Artvee에서 그림 보기"}));
    link.style.aspectRatio="var(--ar)";
    if(r.imgs.length){const i=el("img",{alt:"",loading:"lazy",src:r.imgs[0]});
      i.onload=()=>{if(i.dataset.own)return;r.ok=true;probe(i.src);if(r.auto&&i.naturalWidth){r.auto=false;r.ar=i.naturalWidth/i.naturalHeight;c.style.setProperty("--ar",Math.min(2.4,Math.max(.6,r.ar)))}};
      i.onerror=()=>{r.bad=r.imgs.shift()||r.bad;if(r.imgs.length)i.src=r.imgs[0];else if(own&&!i.dataset.own){i.dataset.own=1;i.src=thumb(own)}else{miss();b.disabled=!own;hint();trouble()}};link.append(i)}else miss();
    const tags=[];if(d){if(d.used.length)tags.push(el("span",{className:"used",textContent:(d.same?"":"제목이 같은 그림: ")+usedText(d.used)}));else tags.push(el("span",{textContent:d.same?"후보에 있음":"제목이 같은 후보 있음"}))}
    const own=d?.same?d.w:null,on=own&&ids.includes(own.id);
    const b=el("button",{className:"pick",textContent:own?(on?`${mname(month)}에서 빼기`:"고르기"):"후보에 넣기",onclick:()=>own?toggle(own.id):bring(r)});b.disabled=!ready||(!own&&!r.imgs.length);
    box.append(link,b,el("div",{className:"tag"},...tags));
    const c=el("article",{className:"work"+(on?" on":"")+(d?.used.length?" dup":"")},box,el("h2",{textContent:r.en||r.slug}),el("p",{textContent:r.a||""}));
    function hint(){if(!own)c.append(el("p",{textContent:"그림 페이지에서 받은 파일을 ‘새 그림 추가’로 넣어 주세요."}))}
    if(!r.imgs.length)hint();
    c.style.setProperty("--ar",Math.min(2.4,Math.max(.6,r.ar)));return r.card=c});
  $("more").hidden=!more;$("more").textContent="이어서 불러오기";
  const A=$("ares");if(from)A.append(...cards);
  else if(A.children.length===cards.length)[...A.children].forEach((x,i)=>{if(x!==cards[i])x.replaceWith(cards[i])});
  else A.replaceChildren(...cards);
}
function trouble(){if(found.some(r=>r.ok)||found.filter(r=>!r.imgs.length).length<Math.min(3,found.length))return;const u=found.find(r=>r.bad)?.bad;$("amsg").textContent=`제목은 찾았지만 Artvee에서 그림을 보내 주지 않았어요.${u?" (그림 주소: "+u.slice(0,120)+")":" (응답에 그림 주소가 없어요)"}`}
function count(){const n=found.filter(r=>dup(r)?.used.length).length;return`${found.length.toLocaleString()}점을 ${more?"불러왔어요.":"모두 찾았어요."}${n?` 이 중 ${n}점은 이미 쓴 그림이거나 제목이 같아요.`:""}`}
const catName=c=>CATS.find(x=>x[0]===c)[1];
function link(){const t=english($("aq").value);$("aopen").href=t.q?"https://artvee.com/main/?s="+encodeURIComponent(t.q):cat?`https://artvee.com/c/${cat}/`:"https://artvee.com/"}
function cats(){$("cats").replaceChildren(...CATS.map(([k,n])=>{const b=el("button",{type:"button",textContent:n,onclick:()=>{cat=k;cats();link();$("cats").querySelector("[aria-pressed=true]").focus();if(k||$("aq").value.trim())search(1)}});b.setAttribute("aria-pressed",k===cat);return b}))}
cats();
const rest=t=>new Promise(r=>setTimeout(r,t)),CAP=3000;
// 첫 20점을 먼저 보여 주고, 나머지는 한 번에 하나씩 이어 받습니다. 3,000점마다 한 번 쉽니다.
let run=null,ctl=null;
const why=e=>e.message==="late"?`Artvee가 ${WAIT/1000}초 동안 답하지 않았어요.`:/^(403|429|503)$/.test(e.message)?`Artvee가 요청을 잠시 막았어요(${e.message}). 몇 분 뒤 다시 해 주세요.`:/^5/.test(e.message)?`Artvee 서버에 오류가 났어요(${e.message}).`:/^\d+$/.test(e.message)?`Artvee가 요청을 받아 주지 않았어요(${e.message}).`:"Artvee에 연결하지 못했어요. 인터넷이 끊겼거나 Artvee가 막았을 수 있어요.";
async function search(page){
  if(page===1||!run){
    const raw=$("aq").value.trim(),t=english(raw),c=cat;
    if(!t.q&&(raw||!c)){$("amsg").textContent=raw?`‘${t.left.join(", ")}’은(는) 영어로 바꾸지 못했어요. 영어로 적어 주세요.`:"찾을 말을 적거나 분류를 골라 주세요.";return}
    const has=w=>` ${t.q.toLowerCase()} `.includes(` ${w} `),K=c?[...new Set(WORDS[c].map(w=>!t.q||has(w)?t.q||w:`${t.q} ${w}`))]:[t.q];
    run={t,c,wide:false,skip:0,jobs:[{q:K[0],page:1,per:20,first:true,next:c?30:PER},...K.slice(1).map(q=>({q,page:1,per:30,dry:0}))]};
    asked=t.q;askedCat=c;link();found=c&&t.q?near(t.q,c):[];more=false;total=0;results()}
  ctl?.abort();ctl=new AbortController();const stop=ctl.signal,{t,c}=run,me=++asking,goal=found.length+CAP,seen=new Set(found.map(x=>x.slug));
  const what=[c&&catName(c),t.q&&`‘${t.q}’`].filter(Boolean).join(" · ");let err=null,since=Date.now(),lates=0;
  $("more").hidden=true;$("stop").hidden=false;
  const tell=()=>{const s=Math.round((Date.now()-since)/1000);$("amsg").textContent=(found.length?`${what}: ${total?`${total.toLocaleString()}점 중 `:""}${found.length.toLocaleString()}점 불러오는 중`:`Artvee에서 ${what} 찾는 중`)+(s>=4?` · Artvee의 답을 ${s}초째 기다리고 있어요`:"")};
  tell();const tick=setInterval(tell,1000);
  try{while(run.jobs.length&&found.length<goal){
    const j=run.jobs[0];let r;since=Date.now();
    try{r=await get2(j,stop)}catch(e){if(me!==asking)return;
      // 낱말 하나만 안 되면 다음 낱말로 넘어가고, 막혔거나 두 번 답이 없으면 멈춥니다.
      if(e.message==="late")lates++;if(run.jobs.length>1&&lates<2&&/^(404|400|5\d\d|late)$/.test(e.message)&&e.message!=="503"){run.skip++;run.jobs.push(run.jobs.shift());if((j.bad=(j.bad||0)+1)>1)run.jobs.pop();err=e;await rest(700);if(me!==asking)return;continue}
      err=e;break}
    if(me!==asking)return;err=null;run.jobs.shift();
    const at=found.length;found.push(...r.list.filter(x=>!seen.has(x.slug)&&seen.add(x.slug)));if(!c||run.wide)total=r.total||0;
    if(j.first){if(r.more)run.jobs.splice(c?run.jobs.length:0,0,{q:j.q,page:1,per:j.next,dry:0})}
    else{j.dry=found.length>at?0:j.dry+1;if(r.more&&j.dry<2)run.jobs.push({...j,page:j.page+1})}
    if(!run.jobs.length&&!found.length&&c&&t.q&&!run.wide){run.wide=true;run.jobs.push({q:t.q,page:1,per:20,first:true,next:PER})}
    if(found.length>at||!at)results(at);$("more").hidden=true;since=Date.now();tell();
    if(run.jobs.length&&!r.had){await rest(j.first?300:700);if(me!==asking)return}
  }}finally{clearInterval(tick)}
  more=run.jobs.length>0;$("stop").hidden=true;$("more").hidden=!more;
  if(err&&!found.length){$("more").textContent="다시 시도";$("more").hidden=false;$("amsg").textContent=`${why(err)} 아래 ‘다시 시도’를 누르거나, ‘Artvee에서 열기’로 연 화면을 복사해서 아래 칸에 붙여넣어 주세요.`;return}
  $("amsg").textContent=!found.length?`${what}에 맞는 그림이 없어요. 다른 영어 낱말이나 분류로 찾아 보세요.`:`${what}: ${count()}${err?` ${why(err)}${more?" 맨 아래 ‘이어서 불러오기’로 이어 받을 수 있어요.":""}`:more?" 더 보려면 맨 아래 ‘이어서 불러오기’를 눌러 주세요.":!c&&total>found.length?` (그림 페이지가 아니거나 겹치는 ${(total-found.length).toLocaleString()}건은 뺐어요.)`:""}${t.left.length?` ‘${t.left.join(", ")}’은(는) 빼고 찾았어요.`:""}${run.wide?` ${catName(c)} 그림이 제목에서 나오지 않아 ‘${t.q}’ 전체 결과를 보여 드려요.`:c?" 제목에 든 낱말로 고른 결과라 Artvee 분류와 조금 다를 수 있어요.":""}`;
  if(found.length)trouble();
}
$("stop").onclick=()=>{asking++;ctl?.abort();more=!!run?.jobs.length;$("stop").hidden=true;$("more").hidden=!more;$("amsg").textContent=found.length?`${count()} 더 보려면 맨 아래 ‘이어서 불러오기’를 눌러 주세요.`:"검색을 멈췄어요."};
$("more").onclick=()=>search(2);
$("af").onsubmit=e=>{e.preventDefault();search(1)};
$("aq").oninput=link;
function pasted(html,text){
  let l=html?parse(html):[];
  if(!l.length)l=[...new Set((text||"").split(/\s+/).map(slugOf).filter(Boolean))].map(s=>item(s,s.replace(/-\d+$/,"").replace(/-/g," ")));
  asking++;ctl?.abort();run=null;$("stop").hidden=true;
  if(!l.length){$("amsg").textContent="붙여넣은 내용에서 Artvee 그림을 찾지 못했어요. 검색 결과 화면 전체나 그림 주소를 붙여넣어 주세요.";return}
  for(const r of l){const w=works.find(x=>x.u===r.slug&&x.mine&&!x.a);if(w&&r.a)db.doc("works/"+w.id).set({...extra.find(x=>x.id===w.id),a:r.a,y:w.y||r.y}).catch(()=>{})}
  found=l;more=false;total=0;$("amsg").textContent="붙여넣은 내용에서 "+count();results();$("amsg").scrollIntoView({block:"center"});
}
$("pbox").onpaste=e=>{e.preventDefault();pasted(e.clipboardData.getData("text/html"),e.clipboardData.getData("text/plain"))};
$("pbox").onchange=()=>{const v=$("pbox").value;$("pbox").value="";if(v.trim())pasted("",v)};
async function bring(r){
  const id="v"+r.slug;
  try{await db.doc("works/"+id).set({id,u:r.slug,ko:r.en||r.slug,en:r.en,a:r.a,y:r.y,d:"",...(r.tx?{tx:r.tx}:{}),remote:r.imgs[0],big:r.big||"",ar:+(+r.ar).toFixed(3),at:Date.now()});results();
    toast("후보에 넣었어요. 고르면 설명 이미지에 자동으로 들어가요.","고르기",()=>{if(!ids.includes(id))toggle(id)})}
  catch{toast("저장하지 못했어요. 인터넷 연결을 확인하고 다시 해 주세요.")}
}
function view(a){$("aview").hidden=!a;$("cview").hidden=$("ctools").hidden=a;$("taba").setAttribute("aria-selected",a);$("tabc").setAttribute("aria-selected",!a);results()}
$("taba").onclick=()=>view(true);$("tabc").onclick=()=>view(false);

function infoBtn(){const on=ids.includes(cur);$("ipick").textContent=on?"빼기":"고르기";$("ipick").disabled=!ready}
function info(id){const w=get(id);if(!w)return;cur=id;$("iimg").src=full(w);$("iimg").alt=w.ko;$("ititle").textContent=w.ko;$("isub").textContent=[w.en,line(w)].filter(Boolean).join(" · ");$("idesc").textContent=w.d||"아직 설명이 없어요.";
  const s=src(w);$("isrc").replaceChildren(...(w.u?["퍼블릭 도메인 · "]:[]),...(s?[el("a",{href:s,target:"_blank",rel:"noopener",textContent:w.u?"Artvee 원본 페이지":"출처 보기"})]:[]));
  $("isrc").append(needs(w)?" · 지금은 작은 미리보기 그림이라 크게 띄우면 흐릿해요. Artvee에서 원본을 받아 ‘정보 고치기’에 넣어 주세요.":"");$("iedit").hidden=!db;$("idel").hidden=!(w.mine&&assets);$("idel").textContent="후보에서 삭제";infoBtn();if(!$("info").open)$("info").showModal();$("info").scrollTop=0}
$("info").onclose=()=>cur=null;
$("ipick").onclick=()=>{const was=ids.includes(cur);toggle(cur);if(!was&&ids.includes(cur))$("info").close();else if(!was){$("ipick").textContent="10점을 다 골랐어요. 하나를 먼저 빼 주세요"}};
$("iclose").onclick=()=>$("info").close();
$("iedit").onclick=()=>{const id=cur;$("info").close();form(id)};
$("idel").onclick=async()=>{
  if($("idel").textContent!=="정말 삭제하기"){$("idel").textContent="정말 삭제하기";return}
  const w=get(cur),u=usedIn(w.id,"");if(u.length){$("idel").textContent=`${usedText(u)}한 기록이 있어 삭제할 수 없어요`;return}
  $("idel").disabled=true;
  try{await db.doc("works/"+w.id).delete();if(w.blob)assets.delete(w.blob).catch(()=>{});$("info").close();toast("후보에서 삭제했어요.")}
  catch{toast("삭제하지 못했어요. 잠시 뒤 다시 해 주세요.");$("info").close()}
  $("idel").disabled=false};

const F=["fko","fa","fy","fd","fsrc"];
function form(id,vals){edit=id||null;const w=id?get(id):{};$("ftitle").textContent=id?"그림 정보 고치기":"새 그림 추가";$("filebox").hidden=!!id&&!w.mine;$("flabel").textContent=id?"원본 파일로 바꾸기 (JPG, PNG, WebP)":"그림 파일 (JPG, PNG, WebP)";$("ffile").value="";
  const v=vals||[w.ko,w.a,w.y,w.d,src(w)];F.forEach((k,i)=>$(k).value=v[i]||"");$("ferr").hidden=true;$("form").showModal()}
$("add").onclick=()=>form();$("fcancel").onclick=()=>$("form").close();
const bad=t=>{$("ferr").textContent=t;$("ferr").hidden=false};
const EXT={jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",webp:"image/webp"};
$("f").onsubmit=async e=>{e.preventDefault();$("ferr").hidden=true;
  const [ko,a,y,d,s]=F.map(k=>$(k).value.trim()),file=$("ffile").files[0];
  if(!edit&&!file)return bad("그림 파일을 골라 주세요.");
  if(!ko)return bad("제목을 적어 주세요.");
  if(s&&!/^https:\/\//.test(s))return bad("출처 주소는 https://로 시작해야 해요.");
  $("fsave").disabled=true;$("fsave").textContent="저장 중";let up=null;
  try{const doc={ko,a,y,d,src:s};
    const old=edit&&extra.find(x=>x.id===edit)||{},id=edit||"u"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
    if(file){const type=file.type||EXT[file.name.split(".").pop().toLowerCase()];
      if(!Object.values(EXT).includes(type)){bad("JPG, PNG, WebP 파일만 넣을 수 있어요.");return}
      const bmp=await createImageBitmap(file).catch(()=>null);if(!bmp){bad("그림을 열 수 없어요. 다른 파일로 해 주세요.");return}
      up=await assets.upload(file,{type});Object.assign(doc,{blob:up.id,ext:type.split("/")[1].replace("jpeg","jpg"),ar:+(bmp.width/bmp.height).toFixed(3)})}
    // 출처가 Artvee 그림 주소면 중복 확인에 쓰도록 기억합니다.
    const sl=slugOf(s);if(!BASE.some(x=>x.id===edit)){doc.u=sl;const o=sl&&works.find(x=>x.u===sl&&x.id!==id);if(o){if(up)assets.delete(up.id);bad(`같은 Artvee 그림이 이미 있어요: 「${o.ko}」${usedIn(o.id,"").length?` (${usedText(usedIn(o.id,""))})`:""}`);return}}
    if(edit&&a!==(get(edit)?.a||""))doc.ae="";
    await db.doc("works/"+id).set({at:Date.now(),...old,...doc,id});if(up&&old.blob)assets.delete(old.blob).catch(()=>{});
    $("form").close();toast(edit?"고친 내용을 저장했어요.":"후보에 새 그림을 넣었어요.")
  }catch(err){if(up)assets.delete(up.id).catch(()=>{});bad(err?.code==="too_large"?"파일이 50MB보다 커요. 크기를 줄여 주세요.":err?.code==="full"?"저장소 사용량이 다 찼어요. Vercel의 Storage 화면을 확인해 주세요.":"저장하지 못했어요. 잠시 뒤 다시 해 주세요.")}
  finally{$("fsave").disabled=false;$("fsave").textContent="저장"}};

function slide(){const l=picked();if(!l.length)return $("show").close();at=(at+l.length)%l.length;const w=l[at];$("simg").src=full(w);$("simg").alt=w.ko;$("scap").textContent=`${w.ko}${line(w)?" | "+line(w):""}`;$("sdesc").textContent=w.d||"";$("snum").textContent=`${at+1} / ${l.length}`;new Image().src=full(l[(at+1)%l.length])}
$("play").onclick=()=>{at=Math.max(0,ids.indexOf(sel));$("show").showModal();slide()};
$("prev").onclick=()=>{at--;slide()};$("next").onclick=()=>{at++;slide()};$("sclose").onclick=()=>$("show").close();
$("show").onkeydown=e=>{if(e.key==="ArrowLeft")$("prev").click();if(e.key==="ArrowRight")$("next").click()};
$("fill").onclick=()=>$("fill").setAttribute("aria-pressed",$("stage").classList.toggle("fill"));
$("capon").onclick=()=>{$("cap").hidden=!$("cap").hidden;$("capon").setAttribute("aria-pressed",!$("cap").hidden)};
$("fwd").onclick=()=>shift(sel,ids.indexOf(sel)-1);$("back").onclick=()=>shift(sel,ids.indexOf(sel)+1);$("out").onclick=()=>toggle(sel);
const textAll=()=>picked().map((w,i)=>`(${i+1}) ${cap1(w)}\n작가: ${who(w)||"-"}\n${w.d||""}`).join("\n\n");
// 내려받을 크기: 비율은 늘이지 않고, 전체를 보이거나(여백) 꽉 채웁니다(가장자리 잘림).
const FIT=[["whole","그림 전체 보이기"],["fill","꽉 채우기"],["squash","비율 바꿔 맞추기"]],BG=[["#ffffff","흰색"],["#000000","검정"],["#1e323b","세방 남색"]];
let size={w:1600,h:1800,fit:"fill",bg:"#ffffff"};
try{const s=JSON.parse(localStorage.getItem("sebang-size"));if(s&&s.w>=200&&s.w<=6000&&s.h>=200&&s.h<=6000&&FIT.some(x=>x[0]===s.fit)&&BG.some(x=>x[0]===s.bg))size=s}catch{}
const foc=(w,a)=>Number.isFinite(w?.[a])?Math.min(1,Math.max(0,w[a])):.5;
function paint(cv,img,W,H,w){cv.width=W;cv.height=H;const g=cv.getContext("2d"),iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height,k=(size.fit==="fill"?Math.max:Math.min)(W/iw,H/ih);g.fillStyle=size.bg;g.fillRect(0,0,W,H);g.imageSmoothingQuality="high";if(size.fit==="squash"){g.drawImage(img,0,0,W,H);return Math.max(W/iw,H/ih)}const f=size.fit==="fill";g.drawImage(img,(W-iw*k)*(f?foc(w,"fx"):.5),(H-ih*k)*(f?foc(w,"fy"):.5),iw*k,ih*k);return k}
let sample=null,sampleW=null;
function setup(){
  $("size").textContent=`크기 ${size.w}×${size.h}`;$("size").setAttribute("aria-label",`내려받을 크기 ${size.w}×${size.h} 바꾸기`);
  const grp=(id,l,key)=>$(id).replaceChildren(...l.map(([v,n])=>{const b=el("button",{textContent:n,onclick:()=>{size[key]=v;keep();$(id).querySelector("[aria-pressed=true]").focus()}});b.setAttribute("aria-pressed",size[key]===v);return b}));
  grp("sfit",FIT,"fit");grp("sbg",BG,"bg");$("sbgbox").hidden=size.fit!=="whole";
  $("shint").textContent=size.fit==="squash"?"그림 전체가 들어가지만, 가로로 긴 그림은 홀쭉하게 눌려 보여요.":size.fit==="fill"?"그림이 화면을 꽉 채우고, 넘치는 가장자리는 잘려요. 보이는 부분은 ‘설명 이미지’에서 그림을 끌어 옮길 수 있어요.":"그림이 잘리지 않고, 남는 곳은 여백 색으로 채워져요.";
  if(sample)paint($("scv"),sample,Math.round(size.w/4),Math.round(size.h/4),sampleW);
}
function keep(){try{localStorage.setItem("sebang-size",JSON.stringify(size))}catch{}setup()}
$("size").onclick=()=>{$("sw").value=size.w;$("sh").value=size.h;const w=get(sel)||picked()[0]||works[0],i=new Image();i.onload=()=>{sample=i;sampleW=w;setup()};i.src=full(w);$("setup").showModal()};
const wh=()=>{const a=Math.round(+$("sw").value),b=Math.round(+$("sh").value);if(a>=200&&a<=6000&&b>=200&&b<=6000){size.w=a;size.h=b;keep()}};
$("sw").oninput=$("sh").oninput=wh;$("swap").onclick=()=>{[$("sw").value,$("sh").value]=[$("sh").value,$("sw").value];wh()};
$("sok").onclick=()=>$("setup").close();$("dok").onclick=()=>$("done").close();
setup();
// 검색으로 넣은 그림은 Artvee가 허용할 때만 파일로 받아집니다.
async function bytes(w){const l=needs(w)?[...new Set([w.big,w.remote])].filter(u=>/^https:\/\/([\w-]+\.)*artvee\.com\//.test(u||"")):[full(w)];for(const u of l)try{const r=await fetch(u,{credentials:"same-origin"});if(r.ok)return await createImageBitmap(await r.blob())}catch{}return null}
const zipGo=async()=>{const all=picked(),miss=[],soft=[];busy=true;tray();let ok=false,n=0;
  try{const z=new JSZip(),cv=document.createElement("canvas");
    for(const [i,w] of all.entries()){$("zip").textContent=`${i+1} / ${all.length} 준비 중`;const img=await bytes(w);if(!img){miss.push([i+1,w.ko]);continue}
      const k=paint(cv,img,size.w,size.h,w);if(k>1.6||needs(w)&&k>1.05)soft.push([i+1,w.ko]);img.close();
      const b=await new Promise(r=>cv.toBlob(r,"image/jpeg",.95));if(!b)throw Error("canvas");z.file(`(${i+1}).jpg`,await b.arrayBuffer(),{compression:"STORE"});n++}
    if(n){z.file("그림설명.txt","\ufeff"+textAll().replace(/\n/g,"\r\n"));
      await downloads.save({filename:`세방_사이니지_${mname(month).replace(/ /g,"_")}.zip`.replace(/[\\/:*?"<>|]/g,"-"),data:await z.generateAsync({type:"blob"})})}
    ok=true}
  catch(e){if(e?.code!=="declined")toast("내려받지 못했어요. 잠시 뒤 다시 해 주세요.")}
  busy=false;$("zip").textContent="내려받기";tray();if(!ok)return;
  report(n,miss,soft,[],`${n}점을 ${size.w}×${size.h} 크기로 내려받았어요.`)};
function report(n,miss,soft,blank,msg){
  if(!miss.length&&!soft.length&&!blank.length)return toast(msg||`설명 이미지 ${n}점을 내려받았어요.`);
  const part=(t,l)=>l.length?[el("p",{textContent:t}),el("ul",{},...l.map(([i,t])=>el("li",{textContent:`(${i}) ${t}`})))]:[];
  $("dtitle").textContent=n?`${n}점을 내려받았어요`:"내려받을 수 있는 그림이 없어요";
  $("dbody").replaceChildren(...part("원본 파일이 없어서 빠진 그림이에요. Artvee에서 원본을 받아 ‘정보 고치기’에 넣어 주세요.",miss),...part("작은 그림을 크게 늘려서 흐릿할 수 있어요. 더 큰 원본으로 바꾸면 선명해져요.",soft),...part("설명이 비어 있는 그림이에요.",blank));$("done").showModal()}

$("zip").onclick=async()=>{if(await gate(zipGo))zipGo()};
// ---- 설명 이미지: 예시 템플릿(1080×1500)에 그림, 제목(연도), 작가, 설명을 넣습니다.
const PW=1080,PH=1500,BOX=[60,40,960,1080],FONTS=[["Pretendard","예시와 같은 고딕"],["Sebang Gothic","세방고딕"]];
let pfont="Pretendard";try{if(localStorage.getItem("sebang-poster-font")==="Sebang Gothic")pfont="Sebang Gothic"}catch{}
const bare=s=>(s||"").replace(/\s*\([^()]*\)\s*$/,"").trim()||s||"",cap1=w=>{const e=bare(w.te||split(w.en||"").t),k=/[가-힣]/.test(w.ko||""),n=bare(w.ko);return k?n+(e&&!/[가-힣]/.test(e)&&n!==e?` (${e})`:""):e||w.ko};
const AE={thaulow:"Frits Thaulow",engadin:"Peder Mørk Mønsted",palmer:"Walter Launt Palmer",windmill:"Laurits Andersen Ring",kenzler:"Carl Kenzler",moras:"Walter Moras",syberg:"Fritz Syberg","landeck-day":"Fritz Müller-Landeck",frost:"Gustaf Fjæstad",davos:"Ernst Ludwig Kirchner",monet:"Claude Monet","landeck-road":"Fritz Müller-Landeck","forest-path":"Peder Mørk Mønsted",lindh:"Bror Lindh",korovin:"Konstantin Korovin",desaegher:"Rodolphe De Saegher",muhlig:"Hugo Mühlig",cullen:"Maurice Cullen",apol:"Louis Apol"};
// 스무 해 넘게 벌어진 두 연도는 그린 때가 아니라 작가의 생몰년으로 봅니다.
const lifeY=y=>{const m=/^\D*(\d{4})\s*(?:년)?\s*[-–—~]\s*(\d{4})\D*$/.exec(y||"");return m&&m[2]-m[1]>20&&m[2]-m[1]<110?[m[1],m[2]]:null};
const lifeOf=a=>{const m=/\(([^()]*\d{4}[^()]*)\)\s*$/.exec(a||"");if(!m||/활동|active|fl\./i.test(m[1]))return"";const y=m[1].match(/\d{4}/g),q=/경|c\.|ca\.|약/.test(m[1])?"경":"";return y.length>1?`${y[0]}–${y[1]}${q}`:/\?\s*[–-]\s*\d{4}|[–-]\s*\d{4}|사망/.test(m[1])?`${y[0]}년 사망`:`${y[0]}년${q}생`.replace("년경생","년경 출생")};
const who=w=>{const a=(w.a||"").replace(/\s*\((?=[^()]*[\d가-힣])[^()]*\)\s*$/,""),e=w.ae??AE[w.id],l=lifeOf(w.a)||(NONE.test(w.a||"")?"":w.life||lifeY(w.y)?.join("–")||"");return(a&&e&&!a.includes(e)?`${a} (${e})`:a)+(a&&l?`, ${l}`:"")};
// 문장이 이어지는 한 문단으로 줄을 채웁니다. 직접 넣은 줄바꿈은 그대로 둡니다.
function wrap(g,text,max){const out=[];for(const para of text.split(/\r?\n/)){let cur="";
  for(const word of para.trim().split(/\s+/)){const j=cur?cur+" "+word:word;if(g.measureText(j).width<=max){cur=j;continue}if(cur)out.push(cur);cur=word;while(g.measureText(cur).width>max){let n=cur.length-1;while(n>1&&g.measureText(cur.slice(0,n)).width>max)n--;out.push(cur.slice(0,n));cur=cur.slice(n)}}
  out.push(cur)}return out}
function poster(cv,img,w){
  if(cv.width!==PW){cv.width=PW;cv.height=PH}const g=cv.getContext("2d"),[x,y,W,H]=BOX,F=`"${pfont}","Malgun Gothic",sans-serif`,B=pfont==="Pretendard"?700:400;
  g.fillStyle="#f5f3ef";g.fillRect(0,0,PW,PH);let k=0;
  if(img){const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;k=Math.max(W/iw,H/ih);g.imageSmoothingQuality="high";g.drawImage(img,x,y,W,H)}
  else{g.fillStyle="#e4e1da";g.fillRect(x,y,W,H)}
  const put=(t,s,b,c,yy,max)=>{do{g.font=`${b} ${s}px ${F}`;g.letterSpacing=`${(-.045*s).toFixed(2)}px`}while(g.measureText(t).width>max&&--s>14);g.fillStyle=c;g.fillText(t,x,yy)};
  g.textBaseline="alphabetic";put(cap1(w),29,B,"#1a1a1a",1160,W);put(who(w),19,400,"#444",1200,W);
  g.fillStyle="#d3d2c1";g.fillRect(x,1222,120,2);
  let s=19,L;for(;;s--){g.font=`400 ${s}px ${F}`;g.letterSpacing=`${(-.035*s).toFixed(2)}px`;L=wrap(g,(w.d||"").trim(),W);if(1267+(L.length-1)*s*1.27<=1470||s<=12)break}
  g.fillStyle="#333";L.forEach((t,i)=>g.fillText(t,x,1267+i*s*1.27));return k}
const pics2=new Map(),cards=new Map();let fontsUp=null;
const fontReady=()=>fontsUp||=Promise.all(['400 19px "Pretendard"','700 29px "Pretendard"','400 19px "Sebang Gothic"'].map(f=>document.fonts.load(f,"가A1"))).catch(()=>{});
const png=cv=>new Promise((ok,no)=>cv.toBlob(b=>b?ok(b):no(Error("canvas")),"image/png"));
const caption=w=>`${cap1(w)}\n${who(w)}\n\n${w.d||""}`.trim();
async function make(w){const img=await bytes(w);if(!img)return null;await fontReady();const cv=document.createElement("canvas"),k=poster(cv,img,w);img.close();return{blob:await png(cv),k}}
function card(id){
  if(cards.has(id))return cards.get(id);
  const cv=el("canvas",{width:PW,height:PH}),warn=el("p",{className:"warn"}),st={cv,warn,id};cv.setAttribute("role","img");
  const save=el("button",{textContent:"이미지 저장",onclick:async()=>{save.disabled=true;try{const i=ids.indexOf(id)+1,r=await make(get(id));if(r)await downloads.save({filename:`(${i}).png`,data:r.blob});else needOpen()}catch{toast("저장하지 못했어요. 잠시 뒤 다시 해 주세요.")}save.disabled=false}});
  const copy=el("button",{textContent:"글 복사",onclick:()=>navigator.clipboard.writeText(caption(get(id))).then(()=>toast("제목, 작가, 설명을 복사했어요."),()=>toast("복사하지 못했어요."))});
  const fix=el("button",{textContent:"정보 고치기",onclick:()=>form(id)});
  const inp=el("input",{maxLength:300,placeholder:"예: Hans am Ende (German, 1864-1918)"}),open=el("a",{target:"_blank",rel:"noopener",textContent:"Artvee에서 보기"});
  const ask=el("form",{className:"whois",hidden:true,onsubmit:e=>{e.preventDefault();const v=inp.value;inp.value="";setArtist(id,v).catch(()=>toast("저장하지 못했어요."))}},el("label",{},el("span",{textContent:"작가 이름, 또는 복사한 Artvee 페이지"}),inp),el("div",{className:"acts"},el("button",{textContent:"넣기"}),open,el("button",{type:"button",className:"whyb",textContent:"확인 내용 복사",onclick:()=>{const w=get(id);navigator.clipboard.writeText(`${w.en||w.ko}\n${src(w)||""}\n${w.why||"확인한 기록이 없어요."}`).then(()=>toast("복사했어요. 클로드 대화창에 붙여 넣어 주세요."),()=>toast("복사하지 못했어요."))}})));
  inp.onpaste=e=>{const h=e.clipboardData.getData("text/html"),t=e.clipboardData.getData("text/plain"),p=pageOf(h,t);if(p.tx||(p.t&&(p.a||p.y))){e.preventDefault();setInfo(id,p).catch(()=>toast("저장하지 못했어요."))}else if(p.a){e.preventDefault();inp.value=p.a}};Object.assign(st,{ask,open});
  st.root=el("article",{},cv,warn,ask,el("div",{className:"acts"},save,copy,fix));
  cards.set(id,st);return st}
// 작은 그림을 먼저 보여 주고, Artvee가 내주는 가장 큰 그림이 열리면 바꿉니다.
function draw(id){const st=cards.get(id),w=get(id);if(!st||!w)return;const l=needs(w)?[...new Set([w.remote,w.big].filter(Boolean))]:[full(w)],u=l.join(" ");let p=pics2.get(id);
  if(p?.u!==u){p={u,img:null,k:0};pics2.set(id,p);for(const s of l){const i=new Image();i.onload=()=>{if(i.naturalWidth>(p.img?.naturalWidth||0)){p.img=i;draw(id)}};i.src=s}}
  const k=poster(st.cv,p.img,w);st.cv.setAttribute("aria-label",`${ids.indexOf(id)+1}번 ${caption(w)}`);
  const anonOk=NONE.test(w.a||"")&&ANON.test(w.ra||"");st.warn.textContent=going?"":[!HAN.test(w.ko||"")&&"제목을 번역하지 못했어요.",w.mine&&(!w.a||NONE.test(w.a)&&!anonOk&&w.ck)&&(w.off?"Artvee에 연결하지 못해서 작가를 확인하지 못했어요.":w.why?"Artvee가 보내 준 자료에 작가 이름이 없어요.":"작가를 찾지 못했어요."),!w.d&&"설명이 비어 있어요.",!needs(w)&&p.img&&k>1.6&&`그림 파일이 작아서(${p.img.naturalWidth}×${p.img.naturalHeight}) 흐릿할 수 있어요.`].filter(Boolean).join(" ");st.warn.hidden=!st.warn.textContent;st.ask.querySelector(".whyb").hidden=!w.why;st.ask.hidden=going||!w.mine||!!w.a&&!(NONE.test(w.a)&&!anonOk);st.open.href=src(w)||"https://artvee.com/"}
function board(){
  if($("board").hidden)return;const l=picked();$("bnone").hidden=!!l.length;$("bzip").disabled=busy||!l.length;fillbox();$("bstate").textContent=`${mname(month)} · ${l.length}점`;
  const roots=l.map(w=>card(w.id).root),P=$("posters");if(P.children.length!==roots.length||roots.some((r,i)=>P.children[i]!==r))P.replaceChildren(...roots);
  l.forEach(w=>draw(w.id));fontReady().then(()=>{if(!$("board").hidden)picked().forEach(w=>draw(w.id))});
}
function bfont(){$("bfont").replaceChildren(...FONTS.map(([v,n])=>{const b=el("button",{textContent:n,onclick:()=>{pfont=v;try{localStorage.setItem("sebang-poster-font",v)}catch{}bfont();board();$("bfont").querySelector("[aria-pressed=true]").focus()}});b.setAttribute("aria-pressed",v===pfont);return b}))}
bfont();
const bzipGo=async()=>{const all=picked(),miss=[],soft=[],blank=[],title=`${mname(month)}`;busy=true;board();let n=0,ok=false;
  try{const z=new JSZip();for(const [i,w] of all.entries()){$("bzip").textContent=`${i+1} / ${all.length} 만드는 중`;const r=await make(w);if(!r){miss.push([i+1,w.ko]);continue}if(r.k>1.6)soft.push([i+1,w.ko]);if(!w.d)blank.push([i+1,w.ko]);z.file(`(${i+1}).png`,await r.blob.arrayBuffer(),{compression:"STORE"});n++}
    if(n)await downloads.save({filename:`세방_설명이미지_${title.replace(/ /g,"_")}.zip`.replace(/[\\/:*?"<>|]/g,"-"),data:await z.generateAsync({type:"blob"})});ok=true}
  catch(e){if(e?.code!=="declined")toast("만들지 못했어요. 잠시 뒤 다시 해 주세요.")}
  busy=false;$("bzip").textContent="전체 내려받기";board();tray();if(ok)report(n,miss,soft,blank)};
$("bzip").onclick=async()=>{if(await gate(bzipGo))bzipGo()};
// ---- 빈 설명 한꺼번에 채우기: 요청 글을 만들고, 받은 답을 읽어 넣습니다.
// ---- 제목, 작가, 설명 자동 작성
// 제목은 낱말 사전과 크롬에 든 번역 기능으로, 작가 정보는 위키데이터(CC0)로 채웁니다. 확인되지 않은 사실은 쓰지 않습니다.
const HAN=/[가-힣]/,flat=s=>(s||"").normalize("NFD").replace(/\p{M}/gu,"").replace(/ł/g,"l").replace(/Ł/g,"L").replace(/ø/g,"o").replace(/Ø/g,"O"),same=s=>flat(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
const table=s=>new Map(s.trim().split(/\s*[|\n]\s*/).map(x=>x.split(":")));
const NOUN=table(`winter:겨울|spring:봄|summer:여름|autumn:가을|fall:가을|christmas:크리스마스|new year:새해|morning:아침|evening:저녁|night:밤|day:날|afternoon:오후|noon:한낮|midday:한낮|dawn:새벽|dusk:해 질 녘|twilight:해 질 녘|sunset:해 질 녘|sunrise:해돋이|moonlight:달빛|sunlight:햇빛|sunshine:햇살|sun:해|moon:달|snow:눈|ice:얼음|frost:서리|hoarfrost:서리|rain:비|storm:폭풍|fog:안개|mist:안개|wind:바람|cloud:구름|sky:하늘
landscape:풍경|scene:풍경|scenery:풍경|view:풍경|idyll:정경|seascape:바다 풍경|cityscape:도시 풍경|river:강|stream:시냇물|brook:시냇물|creek:시냇물|lake:호수|pond:연못|sea:바다|ocean:바다|beach:해변|shore:물가|coast:해안|bay:만|waterfall:폭포|canal:운하|mountain:산|hill:언덕|valley:골짜기|forest:숲|wood:숲|woodland:숲|tree:나무|fir tree:전나무|pine:소나무|birch:자작나무|willow:버드나무|oak:참나무|field:들판|meadow:초원|garden:정원|park:공원|orchard:과수원|path:길|road:길|highroad:큰길|lane:골목길|street:거리|square:광장|bridge:다리|village:마을|town:마을|city:도시|harbor:항구|harbour:항구|port:항구|farm:농가|farmhouse:농가|farmstead:농가|house:집|cottage:오두막|cabin:오두막|hut:오두막|barn:헛간|church:교회|cathedral:대성당|castle:성|tower:탑|windmill:풍차|mill:방앗간|watermill:물레방아|palace:궁전|ruin:폐허|gate:문|window:창문|interior:실내|kitchen:부엌|roof:지붕|haystack:건초더미|boat:배|ship:배|sailboat:돛단배|sleigh:썰매|sledge:썰매|carriage:마차|train:기차
flower:꽃|rose:장미|tulip:튤립|sunflower:해바라기|poppy:양귀비|lily:백합|iris:붓꽃|peony:모란|chrysanthemum:국화|blossom:꽃|bouquet:꽃다발|vase:꽃병|fruit:과일|apple:사과|pear:배|grape:포도|peach:복숭아|lemon:레몬|orange:오렌지|still life:정물|book:책|bird:새|horse:말|cow:소|cattle:소 떼|sheep:양|dog:개|cat:고양이|duck:오리|swan:백조|deer:사슴|butterfly:나비|animal:동물
hunter:사냥꾼|skater:스케이트 타는 사람|fisherman:어부|shepherd:양치기|peasant:농부|farmer:농부|traveler:나그네|traveller:나그네|woman:여인|lady:여인|girl:소녀|boy:소년|man:남자|child:아이|children:아이들|mother:어머니|family:가족|couple:연인|figure:인물|people:사람들|dancer:무용수|musician:음악가|portrait:초상|self portrait:자화상|composition:구성|study:습작|sketch:스케치|poster:포스터
winterlandschaft:겨울 풍경|landschaft:풍경|hiver:겨울|paysage:풍경|neige:눈`);
const ADJ=table(`snowy:눈 덮인|snow covered:눈 덮인|snowcovered:눈 덮인|sunny:햇살 비치는|sunlit:햇살 비치는|moonlit:달빛 비치는|frozen:얼어붙은|frosty:서리 내린|foggy:안개 낀|misty:안개 낀|cloudy:구름 낀|rainy:비 오는|stormy:폭풍 치는|old:오래된|small:작은|little:작은|large:큰|big:큰|red:붉은|blue:푸른|green:초록|yellow:노란|white:하얀|black:검은|golden:황금빛|dark:어두운|quiet:고요한|early:이른|late:늦은|young:젊은|melting:녹는|setting:지는|rural:시골|rocky:바위 많은|wooded:숲이 우거진`);
const TIME=["winter","spring","summer","autumn","fall","christmas","new year","morning","evening","night","afternoon","noon","midday","dawn","dusk","twilight","sunset","sunrise","moonlight"],SEASON=["winter","spring","summer","autumn","fall","christmas","new year"];
const VAGUE=new Set(["day","landscape","scene","scenery","view","idyll","composition","study","sketch","poster","figure","sun","moon","sky","portrait","self portrait"]);
const one=t=>{if(NOUN.has(t)||ADJ.has(t))return t;for(const[a,b]of[[/ies$/,"y"],[/ves$/,"f"],[/(sh|ch|x|ss)es$/,"$1"],[/s$/,""]]){const x=t.replace(a,b);if(x!==t&&NOUN.has(x))return x}if(t==="women")return"woman";if(t==="men")return"man";if(t==="fishermen")return"fisherman";return""};
const words=t=>flat(t).toLowerCase().replace(/['’]s\b/g,"").replace(/&/g," and ").replace(/[^\p{L}\p{N}]+/gu," ").trim().split(" ").filter(Boolean);
// 두 낱말 표현을 먼저 찾고, 없으면 한 낱말씩 찾습니다.
function units(l){const out=[];for(let i=0;i<l.length;i++){const two=i+1<l.length&&one(l[i]+" "+l[i+1]);if(two){out.push(two);i++}else out.push(one(l[i])||"?"+l[i])}return out}
const bat=s=>{const c=s.charCodeAt(s.length-1)-0xac00;return c>=0&&c<11172&&c%28>0},J=(s,a,b)=>s+(bat(s)?a:b);
const PREP={in:"의",at:"의",of:"의",on:" 위의",near:" 근처의",over:" 위의",under:" 아래의",behind:" 뒤의",beside:" 옆의",by:" 옆의",with:"*"};
// 제목의 모든 낱말을 알 때만 옮깁니다. places: 확인된 땅 이름(영어 → 한국어)
function byWords(title,places){
  const seg=l=>{l=l.filter(x=>x!=="the"&&x!=="a"&&x!=="an");if(!l.length)return null;
    const p=l.findIndex((x,i)=>i&&PREP[x]);
    if(p>0){const A=seg(l.slice(0,p)),B=seg(l.slice(p+1));if(!A||!B)return null;const w=l[p];if(w==="with")return`${J(B,"이","가")} 있는 ${A}`;if((w==="on"||w==="by")&&/(날|아침|저녁|밤|오후|녘)$/.test(B))return`${B}의 ${A}`;if(w==="in"&&/(눈|햇살|햇빛|달빛|안개)$/.test(B))return`${B} 속의 ${A}`;return B+PREP[w]+" "+A}
    const n=l.lastIndexOf("and");if(n>0){const A=seg(l.slice(0,n)),B=seg(l.slice(n+1));return A&&B?`${J(A,"과","와")} ${B}`:null}
    const k=places?.get(l.join(" "));if(k)return k;
    const u=units(l);if(u.some(x=>x[0]==="?")||ADJ.has(u.at(-1)))return null;return u.map(x=>NOUN.get(x)||ADJ.get(x)).join(" ").replace(/(겨울|봄|여름|가을) 날/g,"$1날")};
  const parts=title.split(/\s*[,:;]\s*/).filter(Boolean).map(t=>seg(words(t.replace(/,/g," "))));return parts.length&&parts.every(Boolean)?parts.join(", "):""}
const spots=t=>[...t.matchAll(/(?:\b(?:in|at|of|near)\s+|,\s*)((?:\p{Lu}[\p{L}'’-]+)(?:\s+(?:\p{Lu}[\p{L}'’-]+|am|an|der|sur|de|la))*)\s*(?=$|,|\b(?:in|at|on|with|near)\b)/gu)].map(m=>m[1].trim()).filter(x=>units(words(x)).some(u=>u[0]==="?"));

// ---- 작가 이름 나누기
const PART=/^(?:de|del|della|di|da|du|van|von|vom|der|den|ter|ten|la|le|am|af|av|y|zu|zur|el|of|the|d’|d')$/i;
function person(s){if(/(river|lake|street|valley|park|bridge|mountains?|island|bay|creek|sea|village)$/i.test(s.trim()))return false;const l=s.replace(/\(.*\)/,"").trim().split(/\s+/);return l.length>=2&&l.length<=6&&!/\d/.test(s)&&!/^(the|a|an)$/i.test(l[0])&&l.every(x=>PART.test(x)||/^\p{Lu}[\p{L}.'’-]*$/u.test(x))&&units(words(l.join(" "))).filter(u=>u[0]!=="?").length<Math.max(1,l.length-1)&&!l.some(x=>PREP[x])}
function split(title){
  let t=title.trim(),a="",y="";
  let m=/\s*\(([^)]*\d{3,4}[^)]*|[^)]*\d+(?:st|nd|rd|th) century[^)]*)\)\s*$/i.exec(t);if(m){y=m[1];t=t.slice(0,m.index).trim()}
  m=/^(.+?)\s+[–—-]\s+(.+)$/.exec(t);if(m&&person(m[1])){a=m[1].trim();t=m[2].trim()}
  if(!y&&(m=/[\s,]+((?:1[3-9]|20)\d\d(?:\s*[-–\/]\s*(?:\d{4}|\d{2}))?)$/.exec(t))){y=m[1];t=t.slice(0,m.index).trim()}
  const l=lifeY(y);return{t:t||title,a:l&&a?`${a} (${l.join(" – ")})`:a,y:l?"":y,l}}
function yearKo(y){y=(y||"").trim();if(!y||HAN.test(y))return y;let m;const c=/\b(c|ca|circa|about|around)\b\.?/i.test(y);
  if(m=/(\d{1,2})(?:st|nd|rd|th) century/i.exec(y))return`${m[1]}세기`;
  if(m=/(\d{4})\s*[-–\/]\s*(\d{4}|\d{2})(?!\d)/.exec(y))return`${m[1]}–${m[2].length===2?m[1].slice(0,2)+m[2]:m[2]}년`;
  if(m=/(\d{4})s\b/.exec(y))return`${m[1]}년대`;
  if(m=/\d{4}/.exec(y))return`${m[0]}년${c?"경":""}`;return""}
const NATS=table(`german:독일|french:프랑스|dutch:네덜란드|belgian:벨기에|danish:덴마크|swedish:스웨덴|norwegian:노르웨이|finnish:핀란드|english:영국|british:영국|scottish:스코틀랜드|irish:아일랜드|american:미국|canadian:캐나다|italian:이탈리아|spanish:스페인|portuguese:포르투갈|swiss:스위스|austrian:오스트리아|czech:체코|polish:폴란드|hungarian:헝가리|russian:러시아|ukrainian:우크라이나|japanese:일본|chinese:중국|australian:호주|greek:그리스|slovak:슬로바키아|romanian:루마니아|croatian:크로아티아|estonian:에스토니아|latvian:라트비아|mexican:멕시코|brazilian:브라질`);
// "Hans am Ende (German, 1864 – 1918)" 꼴에서 이름과 나라, 연도를 나눕니다.
function rawArtist(a){const m=/^(.*?)\s*\(([^()]*)\)\s*$/.exec(a||"");if(!m)return{n:(a||"").trim()};const y=m[2].match(/\d{4}/g)||[],k=m[2].toLowerCase().match(/[a-z]+/g)||[];return{n:m[1].trim(),nat:k.map(x=>NATS.get(x)).find(Boolean)||"",b:y[0]||"",e:y[1]||""}}

// ---- 위키데이터: 작가와 땅 이름
const wd=async p=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);try{const r=await fetch("https://www.wikidata.org/w/api.php?"+new URLSearchParams({...p,format:"json",origin:"*"}),{signal:c.signal,credentials:"same-origin"});if(!r.ok)throw Error(r.status);const j=await r.json();if(j.error)throw Error(j.error.code);return j}finally{clearTimeout(t)}};
const find=async(q,lg)=>(await wd({action:"wbsearchentities",search:q,language:lg,uselang:lg,type:"item",limit:15})).search.filter(s=>same(s.match?.text||s.label)===same(q)).map(s=>s.id);
const ents=async(ids,props)=>ids.length?(await wd({action:"wbgetentities",ids:ids.slice(0,40).join("|"),props,languages:"ko|en"})).entities||{}:{};
const vals=(e,p)=>{const l=(e.claims?.[p]||[]).filter(c=>c.rank!=="deprecated"&&c.mainsnak?.snaktype==="value"),b=l.filter(c=>c.rank==="preferred");return(b.length?b:l).map(c=>c.mainsnak.datavalue.value)};
const qs=(e,p)=>vals(e,p).map(v=>v.id).filter(Boolean),yr=(e,p)=>{const l=[...new Set(vals(e,p).filter(v=>v.precision>=9&&v.time?.[0]==="+").map(v=>String(+v.time.slice(1,5))))];return l.length===1?l[0]:""};
const lab=(e,l="ko")=>e?.labels?.[l]?.value||"",clean=s=>s.replace(/\s*\([^)]*\)\s*$/,"").trim(),koLab=e=>{const s=clean(lab(e));return HAN.test(s)?s:""};
const JOB={Q1028181:"화가",Q644687:"삽화가",Q33231:"사진가",Q1925963:"그래픽 아티스트",Q11569986:"판화가",Q329439:"판화가",Q15296811:"소묘 화가",Q483501:"미술가"};
const LAND={Q183:"독일",Q142:"프랑스",Q55:"네덜란드",Q31:"벨기에",Q35:"덴마크",Q34:"스웨덴",Q20:"노르웨이",Q33:"핀란드",Q145:"영국",Q27:"아일랜드",Q30:"미국",Q16:"캐나다",Q38:"이탈리아",Q29:"스페인",Q45:"포르투갈",Q39:"스위스",Q40:"오스트리아",Q213:"체코",Q36:"폴란드",Q28:"헝가리",Q159:"러시아",Q212:"우크라이나",Q17:"일본",Q148:"중국",Q408:"호주",Q41:"그리스"};
const artists=new Map();
function artist(raw){const k=same(raw.n)+"|"+raw.b+raw.e;if(!artists.has(k)){const p=look(raw);artists.set(k,p);p.catch(()=>artists.delete(k))}return artists.get(k)}
async function look(raw){
  const E=await ents(await find(raw.n,HAN.test(raw.n)?"ko":"en"),"labels|claims");
  // 이름이 똑같은 미술가가 한 명일 때만 그 사람으로 봅니다. 연도를 알면 연도도 맞아야 합니다.
  const l=Object.values(E).filter(e=>qs(e,"P31").includes("Q5")&&qs(e,"P106").some(q=>JOB[q])&&(!raw.b||!yr(e,"P569")||yr(e,"P569")===raw.b)&&(!raw.e||!yr(e,"P570")||yr(e,"P570")===raw.e));
  if(l.length!==1)return null;
  const e=l[0],nat=qs(e,"P27"),now=nat.filter(q=>LAND[q]),mv=qs(e,"P135").slice(0,2),bp=qs(e,"P19").slice(0,1),q1=p=>qs(e,p).slice(0,p==="P69"?2:1),L=await ents([...new Set([...nat,...mv,...bp,...["P20","P69","P937","P1066","P136","P463"].flatMap(q1)])],"labels").catch(()=>({}));
  const k1=p=>q1(p).map(q=>koLab(L[q])).filter(Boolean);return{id:e.id,ed:k1("P69"),dp:k1("P20")[0],wk:k1("P937")[0],tc:k1("P1066")[0],gn:k1("P136")[0],mb:k1("P463")[0],ko:koLab(e),en:lab(e,"en"),b:yr(e,"P569"),e:yr(e,"P570"),job:JOB[Object.keys(JOB).find(q=>qs(e,"P106").includes(q))],nat:now.length===1?LAND[now[0]]:!now.length&&nat.length===1?koLab(L[nat[0]]):"",mv:mv.map(q=>koLab(L[q])).filter(Boolean),bp:bp.map(q=>koLab(L[q])).filter(Boolean)[0]||""}}
// 같은 작가의 같은 제목 그림이 하나만 있을 때만 그 연도를 씁니다. 흔한 제목은 찾지 않습니다.
async function yearOf(t,id){if(units(words(t)).filter(x=>x[0]==="?").length<1||words(t).length<3)return"";const l=Object.values(await ents(await find(t,"en"),"claims")).filter(e=>qs(e,"P170").includes(id));return l.length===1?yr(l[0],"P571"):""}
// 작가를 모를 때: 흔하지 않은 제목이 위키데이터 그림 한 점하고만 같으면 그 작가로 봅니다.
async function byTitle(t){const u=units(words(t));if(u.length<3||!u.some(x=>x[0]==="?"))return null;const l=Object.values(await ents(await find(t,"en"),"claims")).filter(e=>qs(e,"P31").includes("Q3305213"));if(l.length!==1||qs(l[0],"P170").length!==1)return null;const e=Object.values(await ents(qs(l[0],"P170"),"labels|claims"))[0],b=e&&yr(e,"P569");return e&&lab(e,"en")?{n:lab(e,"en"),b,y:yr(l[0],"P571")}:null}
const land=new Map();
async function place(n){const k=words(n).join(" ");if(!land.has(k)){const E=Object.values(await ents(await find(n,"en"),"labels|claims"));land.set(k,koLab(E.find(e=>vals(e,"P625").length&&koLab(e))))}return[k,land.get(k)]}

// ---- 크롬에 들어 있는 번역 기능 (크롬 138부터, 처음 한 번 번역 자료를 받습니다)
const tr=new Map(),slow=new Set();let trNote="",noTr=false;
const tongue=t=>/\b(der|die|das|und|im|mit|bei|landschaft|winterlandschaft|am)\b/i.test(t)?"de":/\b(le|la|les|du|des|et|sur|paysage|hiver)\b/i.test(t)?"fr":"en";
function translator(s="en"){
  if(!("Translator"in self)){trNote="none";return Promise.resolve(null)}
  if(!tr.has(s)){const p=Translator.create({sourceLanguage:s,targetLanguage:"ko",monitor(m){m.addEventListener("downloadprogress",e=>{trNote=e.loaded<1?"load":"";note(e.loaded)})}}).then(t=>{trNote="";return t},e=>{tr.delete(s);trNote=e.name==="NotAllowedError"?"click":"fail";return null});tr.set(s,p)}
  // 번역 자료를 받는 동안 나머지 글이 멈추지 않게 잠깐만 기다리고, 다 받으면 다시 채웁니다.
  if(slow.has(s))return Promise.resolve(null);const p=tr.get(s);let late=true;return Promise.race([p.then(t=>{late=false;return t}),new Promise(r=>setTimeout(()=>{if(late){trNote||="load";slow.add(s);p.then(t=>{slow.delete(s);note();if(t){tried.clear();auto()}})}r(null)},4000))])}
const toKo=async(t,s)=>{const x=await translator(s);if(!x){noTr=trNote!=="none";return""}try{const r=(await x.translate(t)).trim();return HAN.test(r)?r:""}catch{return""}};

// ---- 색: 그림 파일을 읽을 수 있을 때만 실제 색을 재서 씁니다.
function tones(img){const c=document.createElement("canvas");c.width=c.height=48;const g=c.getContext("2d",{willReadFrequently:true});g.drawImage(img,0,0,48,48);const D=g.getImageData(0,0,48,48).data,n={},T=[];let sum=0;
  for(let i=0;i<D.length;i+=4){const[r,k,b]=[D[i],D[i+1],D[i+2]],M=Math.max(r,k,b),m=Math.min(r,k,b),d=M-m,v=(M+m)/2;sum+=.299*r+.587*k+.114*b;let t;
    if(d<26||d/(M||1)<.14)t=v>190?"흰색":v<60?"검은색":"회색";else{const h=((M===r?(k-b)/d+6:M===k?(b-r)/d+2:(r-k)/d+4)*60)%360;t=h<18||h>=335?(v>165?"분홍색":"붉은색"):h<48?(v<150?"갈색":"주황색"):h<70?"노란색":h<165?"초록색":h<260?"푸른색":"보라색"}n[t]=(n[t]||0)+1;T.push(t)}
  const l=Object.entries(n).sort((a,b)=>b[1]-a[1]).filter(x=>x[1]>2304*.16).slice(0,2).map(x=>x[0]),L=sum/2304;const band=(a,b)=>{const m={};for(let i=a*48*4;i<b*48*4;i+=4){const t=T[i/4];m[t]=(m[t]||0)+1}const e=Object.entries(m).sort((x,y)=>y[1]-x[1])[0];return e[1]>(b-a)*48*.4?e[0]:""};
let q2=0;for(let i=0;i<D.length;i+=4){const v=.299*D[i]+.587*D[i+1]+.114*D[i+2]-sum/2304;q2+=v*v}
  let acc=null;for(const[t,k]of Object.entries(n))if(!l.includes(t)&&/붉은|분홍|주황|노란|초록|푸른|보라/.test(t)&&k>2304*.015&&k<2304*.12){let sx=0,sq=0;T.forEach((z,i)=>{if(z===t){sx+=i%48;sq+=(i%48)**2}});const mx=sx/k,sp=Math.sqrt(sq/k-mx*mx);if(sp<9&&(!acc||k>acc[2]))acc=[t,mx<16?"왼쪽":mx<32?"가운데":"오른쪽",k]}
  return{sd:Math.sqrt(q2/2304),acc,l,top:band(0,19),bot:band(29,48),v:L>165?"밝은":L<85?"어두운":""}}
async function color(w){if(needs(w))for(const u of[w.remote,w.big].filter(Boolean))try{const r=await fetch(u,{credentials:"same-origin"});if(r.ok){const b=await createImageBitmap(await r.blob());try{return tones(b)}finally{b.close()}}}catch{}
  if(needs(w))return null;const b=await bytes(w).catch(()=>null);if(!b)return null;try{return tones(b)}finally{b.close()}}

// ---- 설명 3줄: 작가 기록, 연도, 색처럼 확인되는 내용으로만 씁니다.
const ruler=document.createElement("canvas").getContext("2d");
const rows=d=>{ruler.font=`400 19px "${pfont}","Malgun Gothic",sans-serif`;ruler.letterSpacing="-0.67px";return wrap(ruler,d,BOX[2]).length};
const PLACE=new Set("fir tree,tree,pine,birch,willow,oak,river,stream,brook,creek,lake,pond,sea,ocean,beach,shore,coast,bay,waterfall,canal,mountain,hill,valley,forest,wood,woodland,field,meadow,garden,park,orchard,path,road,highroad,lane,street,square,bridge,village,town,city,harbor,harbour,port,farm,farmhouse,farmstead,house,cottage,cabin,hut,barn,church,cathedral,castle,tower,windmill,mill,watermill,palace,ruin,snow,ice,frost,rain,storm,fog,mist,cloud,paysage,winterlandschaft,landschaft".split(","));
const L2=s=>/[가-힣]$/.test(s)?bat(s):/[lmn]$/i.test(flat(s)),J2=(s,a,b)=>s+(L2(s)?a:b);
function scene(t,at){
  const u=units(words(t).filter(x=>x!==",")).filter(x=>x[0]!=="?"),S=[...new Set(u.filter(x=>TIME.includes(x)))].sort((a,b)=>SEASON.includes(b)-SEASON.includes(a)).slice(0,2).map(x=>NOUN.get(x)).join(" "),
    N=[...new Set(u.filter(x=>NOUN.has(x)&&!TIME.includes(x)&&!VAGUE.has(x)).map(x=>NOUN.get(x)))].slice(0,2),n=N.length>1?J(N[0],"과","와")+" "+N[1]:N[0]||"",p=at?at+"의 ":"";
  if(u.includes("still life"))return"정물";if(u.includes("self portrait"))return"자신의 모습";if(u.includes("portrait"))return"인물의 모습";
  const view=u.some(x=>NOUN.has(x)&&!TIME.includes(x)&&!VAGUE.has(x))?u.filter(x=>NOUN.has(x)&&!TIME.includes(x)&&!VAGUE.has(x)).every(x=>PLACE.has(x)):true;
  return n&&!view?`${p}${S?S+"의 ":""}${n}`:S||n?`${p}${[S,n].filter(Boolean).join(" ")} 풍경`:at?`${at}의 풍경`:""}
// 첫 문장은 누가 언제 무엇을 그렸는지, 다음은 작가, 마지막은 화면의 색입니다.
function parts({t,y,at,A,name,c}){
  const out=[],s=scene(t,at),yy=y&&y!=="연도 미상"?y.replace(/경$/,"경")+"에 ":"",life=A?.b&&A.e?`(${A.b}~${A.e})`:"";
  const what=s?`${J(s,"을","를")} ${A?.job==="사진가"?"담은":"그린"} 작품`:"남긴 작품";
  if(name)out.push(`${A?.nat?A.nat+" ":""}${A?.job||"작가"} ${name}${life}${L2(name)?"이":"가"} ${yy}${what}입니다.`);
  else if(s)out.push(`${yy}${what}입니다.`);else if(yy)out.push(`${yy}제작된 작품입니다.`);
  if(A){const nm=J2(name,"은","는"),v=[];
    if(A.bp)v.push(`${A.bp}에서 태어나`);if(A.ed?.length)v.push(`${A.ed.join(", ")}에서 공부했`);if(A.wk)v.push(`${A.wk}에서 활동했`);if(A.dp&&A.dp!==A.wk)v.push(`${A.e?A.e+"년 ":""}${A.dp}에서 세상을 떠났`);
    if(v.length>1||(v.length&&!A.bp)){const l=v.map((x,i)=>i===v.length-1?x+(/태어나$/.test(x)?"났습니다":"습니다"):/태어나$/.test(x)?x:x+"으며,").join(" ");out.push(`${nm} ${l}.`)}
    else if(A.bp)out.push(`${nm} ${A.bp}에서 태어났습니다.`);
    if(A.tc)out.push(`${A.tc}에게 그림을 배웠습니다.`);
    if(A.mv?.length)out.push(`${A.gn?`${J(A.gn,"을","를")} 그린 `:""}${A.mv.join(", ")} 작가로 분류됩니다.`);else if(A.gn)out.push(`주로 ${J(A.gn,"을","를")} 그렸습니다.`);
    if(A.mb)out.push(`${A.mb}의 회원이기도 했습니다.`)}
  if(c?.top&&c.bot&&c.top!==c.bot)out.push(`화면 위쪽은 ${J(c.top,"이","가")}, 아래쪽은 ${J(c.bot,"이","가")} 넓게 차지하며${c.v?` 전체적으로 ${c.v} 분위기를 냅니다`:" 대비를 이룹니다"}.`);
  else if(c?.l.length)out.push(`화면은 ${c.l.length>1?J(c.l[0],"과","와")+" "+J(c.l[1],"이","가"):J(c.l[0],"이","가")} 넓게 차지하고 있습니다.`);
  if(c?.acc)out.push(`${c.acc[1]}에 작게 보이는 ${J(c.acc[0],"은","는")} 화면에 변화를 주며 시선을 모읍니다.`);
  if(c)out.push(c.sd>58?"밝은 곳과 어두운 곳의 차이가 뚜렷해 장면의 깊이가 잘 드러납니다.":c.sd<34?"명암의 차이가 크지 않아 차분하고 부드러운 인상을 줍니다.":"밝고 어두운 부분이 고르게 어우러져 안정된 느낌을 줍니다.");
  return out}
const fit3=l=>{let d="";for(const s of l){const j=d?d+" "+s:s;if(d&&rows(j)>4)continue;d=j;if(rows(d)>=3&&ruler.measureText(d).width>BOX[2]*2.5)break}return d};
const compose=o=>fit3(parts(o));
// 문장 끝을 ‘~습니다’로 맞춥니다.
function formal(s){return s.replace(/([가-힣]+)([.!])(?=\s|$)/g,(m,w,e)=>{
  let x=w;const add=(c,j)=>String.fromCharCode(c.charCodeAt(0)-(c.charCodeAt(0)-0xac00)%28+j),jong=c=>(c.charCodeAt(0)-0xac00)%28;
  if(/니다$/.test(w))return m;
  if(/(이에요|예요)$/.test(w))x=w.replace(/이에요$|예요$/,"입니다");
  else if(/[어아]요$/.test(w)&&w.length>2&&jong(w.at(-3))>=18)x=w.slice(0,-2)+"습니다";
  else if(/해요$/.test(w))x=w.slice(0,-2)+"합니다";else if(/돼요$/.test(w))x=w.slice(0,-2)+"됩니다";else if(/줘요$/.test(w))x=w.slice(0,-2)+"줍니다";
  else if(/[가-힣]워요$/.test(w)&&!/[배채태피키세외비치지우재깨]워요$/.test(w))x=w.slice(0,-3)+add(w.at(-3),17)+"습니다";
  else if(/[와워려져겨쳐여셔켜펴나가서]요$/.test(w)){const c=w.at(-2),k={와:"옵",워:"웁",려:"립",져:"집",겨:"깁",쳐:"칩",여:"입",셔:"십",켜:"킵",펴:"핍",나:"납",가:"갑",서:"섭"}[c];x=w.slice(0,-2)+k+"니다"}
  else if(/[어아]요$/.test(w)&&w.length>2&&jong(w.at(-3)))x=jong(w.at(-3))===8?w.slice(0,-3)+add(w.at(-3),17)+"니다":w.slice(0,-2)+"습니다"
  else if(/이다$/.test(w))x=w.slice(0,-2)+"입니다";
  else if(/다$/.test(w)&&w.length>1){const c=w.at(-2),j=jong(c);x=j===4||j===0?w.slice(0,-2)+add(c,17)+"니다":w.slice(0,-1)+"습니다";if(/는다$/.test(w))x=w.slice(0,-2)+"습니다"}
  return x+e})}
// Artvee가 설명 글을 함께 보내 주면 그 글을 앞에서 네 문장까지 번역해 씁니다.
const story=x=>{const l=(x||"").replace(/\s+/g," ").match(/[^.!?]+(?:[.!?](?!\s|$)[^.!?]*)*[.!?]+(?=\s|$)/g)||[];const k=l.map(s=>s.trim()).filter(s=>s.length>25&&!/download|licen[cs]e|artvee|cookie|sign in|log in|collection|\bpx\b|\bMB\b|copyright|public domain|https?:/i.test(s)).slice(0,7);return k.join(" ").length>80?k:[]};

// ---- 채우기. 직접 적은 글은 건드리지 않고, 비었거나 자동으로 쓴 칸만 바꿉니다.
const mine=(w,f)=>f==="a"&&NONE.test(w.a||"")?false:f==="d"?!!w.d&&w.d!==w.g?.d:f==="y"?!!w.y&&HAN.test(w.y)&&w.y!==w.g?.y:!!w[f]&&HAN.test(w[f])&&w[f]!==w.g?.[f];
const lacks=w=>!w.d||!w.a||!HAN.test(w.ko||"");
const autod=w=>!!w.d&&w.d===w.g?.d,oldY=w=>!(w.g?.v>=4)&&(autod(w)&&(/\d년(?:경|대)?에 (?:.*(?:그린|담은) 작품|남긴 작품|제작된 작품)/.test(w.d)||lifeY(w.y))||!!w.g?.ko&&w.ko===w.g.ko&&bare(w.ko)!==w.ko),wants=w=>lacks(w)||oldY(w)||(autod(w)&&!(w.g.v>=2))||(!!w.mine&&!!w.a&&!mine(w,"a")&&!NONE.test(w.a)&&!(w.g?.v>=3)&&(!lifeOf(w.a)||!HAN.test(w.a.replace(/\([^()]*\)\s*$/,""))))||!!w.g?.r||(w.mine&&NONE.test(w.a||"")&&w.ck!==3);
const ANON=/^(anonymous|unknown|unidentified|artist unknown)\b/i,NONE=/^(작가\s*)?미상/;
const tried=new Set();let going=false,doing=0;
function note(p){if(p!=null)noteP=p;fillbox()}let noteP=0;
async function fillOne(id){
  let w=get(id);if(!w)return;const base=BASE.some(x=>x.id===id),raw0=w.ra||(w.a&&!HAN.test(w.a)?w.a:"");let more={},retry=false;noTr=false;let sp=split(w.en||w.ko||"");
  let ra=raw0||(mine(w,"a")?"":sp.a),tx=w.tx||"";
  // 예전에 넣은 그림은 작가와 설명을 Artvee에서 한 번 더 확인합니다.
  if(w.u&&!base&&w.ck!==3&&(!ra||!tx||ANON.test(ra))&&!mine(w,"a")){const why=[],x=await whoIs(w.u,why);if(x.a&&(!ra||ANON.test(ra)))ra=x.a;tx=x.tx||tx;if(x.y&&!w.y)sp.y=x.y;if(!w.big&&x.big)more.big=x.big;more.why=why.join("\n").slice(0,4000);more.off=x.ok?0:1;if(x.ok&&(ra||!x.bad))more.ck=3}
  if(!ra&&!mine(w,"a"))try{const f=await byTitle(sp.t);if(f){ra=f.n+(f.b?` (${f.b})`:"");if(f.y&&!sp.y&&!w.y)sp.y=f.y}}catch{retry=true}
  const R=rawArtist(mine(w,"a")?w.a:ra),ly=lifeY(w.life)||lifeY(w.y)||sp.l;if(ly&&!R.b&&R.n){R.b=ly[0];R.e=ly[1]}if(ly&&!w.life)more.life=ly.join("–");let y=lifeY(w.y)?"":mine(w,"y")?w.y:yearKo(HAN.test(w.y||"")?sp.y||w.y:w.y||sp.y);
  const anon=ANON.test(R.n);let A=null;
  if(R.n&&!anon)try{A=await artist(R)}catch{retry=true}
  if(!A&&R.n&&!anon&&(R.b||R.nat))A={ko:"",en:R.n,b:R.b,e:R.e,nat:R.nat,job:"작가",mv:[],bp:""};
  const g={},t=bare(sp.t),eng=A?.en||(HAN.test(R.n)?w.ae||"":R.n);
  // 작가
  let nameKo=HAN.test(R.n)?R.n:A?.ko||"",loose=false;
  if(R.n&&!anon&&!nameKo){let k=/^(?:그 )?화가(?:는|인|가|,)?\s+([가-힣][가-힣\s·-]*?)(?:입니다|이다|이에요|예요)?[.\s]*$/.exec(await toKo(`The painter ${R.n}.`,"en"))?.[1]||await toKo(R.n,"en");const n=R.n.split(/[\s-]+/).length;if(/^[가-힣\s-]+$/.test(k)&&k.split(/[\s-]+/).length===n&&!/(는|은|에서|에게|끝에)$/.test(k)){nameKo=k;loose=true}}
  if(!mine(w,"a"))if(anon)g.a="작가 미상";else if(R.n){const f=[R.nat||A?.nat,(A?.b||A?.e)&&`${A.b||"?"}–${A.e||""}`].filter(Boolean).join(", ");g.a=(nameKo||eng||R.n)+(f?` (${f})`:"")}
  if(g.a)more.ae=anon?R.n:nameKo?eng||R.n:"";
  // 제목
  const P=new Map();if(!mine(w,"ko")){for(const s of spots(t))try{const[k,v]=await place(s);if(v)P.set(k,v)}catch{retry=true}
    let k=byWords(t,P);if(!k){k=(await toKo(t,tongue(t))).replace(/^["'“‘「]+|["'”’」.]+$/g,"").trim()}
    if(k)g.ko=bare(k).slice(0,80)}
  if(y&&!mine(w,"y"))g.y=y;
  // 설명
  if(!mine(w,"d")){await fontReady();const src2=[];for(const s of story(tx)){const k=HAN.test(s)?s:await toKo(s,"en");if(!k)break;src2.push(formal(k))}
    const o={t:!HAN.test(t)?t:Object.keys(KO).filter(k=>t.includes(k)).map(k=>KO[k]).join(" ")||t,y:"",at:[...P.values()][0]||"",A:A&&{...A,nat:R.nat||A.nat},name:anon?"":nameKo||eng||R.n,c:await color(w)},all=parts(o);
    let d=src2.length?fit3([all[0],...src2,...all.slice(1)].filter(Boolean)):fit3(all);g.d=d}
  // 미리 조사해 둔 그림이면 그 내용을 씁니다. 작가 이름이 다르면 쓰지 않습니다.
  const rd=READY.find(r=>[t,sp.t].some(z=>r.k===words(z).filter(x=>x!==",").join(" "))&&(R.n&&!anon?r.w?same(R.n+" "+(A?.en||"")).includes(r.w)||HAN.test(R.n)&&R.n===clean(r.a||""):r.free:r.free));
  if(rd){for(const f of["ko","a","y","d"])if(rd[f]&&!mine(w,f))g[f]=rd[f];if(rd.a)more.ae=rd.ae;noTr=false;retry=false}
  // 기다리는 동안 바뀐 내용을 지키려고 저장 직전에 다시 읽습니다.
  w=get(id);if(!w)return;const put={};for(const f of["ko","a","y","d"])if(g[f]&&!mine(w,f))put[f]=g[f];
  if(!put.a)delete more.ae;
  const old=extra.find(x=>x.id===id)||{id};
  await db.doc("works/"+id).set({...old,...more,...put,te:t,...(lifeY(w.y)?{y:""}:{}),ra,tx:tx.slice(0,3000),g:{...old.g,...put,v:4,r:retry?1:noTr?2:0,loose:rd?0:put.a?+loose:old.g?.loose||0}})}
// Artvee 그림 페이지를 통째로 복사한 글에서 제목, 작가, 연도, 설명을 읽습니다.
function pageOf(html,text){
  const d=new DOMParser().parseFromString(html||"","text/html");d.querySelectorAll("script,style,nav,header,footer").forEach(x=>x.remove());
  const h1=[...d.querySelectorAll("h1")].find(x=>x.textContent.trim()),sp=split(h1?h1.textContent.trim():""),slugs=[...d.querySelectorAll("a[href]")].map(a=>slugOf(a.getAttribute("href"))).filter(Boolean),
    long=[...d.querySelectorAll("p,div,td,span,li")].filter(x=>!x.querySelector("p,div,li,table")&&(!h1||h1.compareDocumentPosition(x)&4)).map(x=>x.textContent.replace(/\s+/g," ").trim()).filter(x=>x.length>120),
    tx=(long.length?[...new Set(long)]:(text||"").split(/\n+/).map(x=>x.trim()).filter(x=>x.length>120)).join(" ").slice(0,3000);
  return{t:h1?sp.t:"",a:artistIn(html)||sp.a,y:sp.y,tx,slugs}}
async function setInfo(id,p){const w=get(id),o=extra.find(x=>x.id===id)||{id},n={...o,ck:3,g:{...o.g,r:2,v:1}};
  if(p.a&&!(w.a&&mine(w,"a"))){n.ra=p.a;n.a="";n.ae="";n.g.a=""}if(p.y&&!mine(w,"y"))n.y=p.y;if(p.tx)n.tx=p.tx;
  await db.doc("works/"+id).set(n);tried.delete(id);translator("en");auto();toast(`「${w.ko}」에 ${[p.a&&"작가",p.tx&&"설명"].filter(Boolean).join(", ")}을(를) 넣었어요.`)}
// 그림마다 자리를 찾지 않아도 되게, 화면 어디서든 붙여넣으면 제목으로 그림을 찾습니다.
addEventListener("paste",e=>{if(e.target.closest?.("input,textarea")||($("board").hidden&&!$("need").open))return;const p=pageOf(e.clipboardData.getData("text/html"),e.clipboardData.getData("text/plain"));if(!p.t||!(p.a||p.y||p.tx))return;e.preventDefault();
  const l=picked().filter(w=>w.mine),k=same(p.t),w=l.find(w=>same(w.te||split(w.en||"").t)===k)||l.find(w=>w.u&&p.slugs[0]===w.u);if(!w)return toast(`‘${p.t.slice(0,60)}’은(는) 고른 그림에 없어요.`);setInfo(w.id,p).catch(()=>toast("저장하지 못했어요."))});
// Artvee에 적힌 작가를 붙여넣으면 한국어 이름과 설명을 다시 씁니다.
async function setArtist(id,raw){raw=raw.replace(/\s+/g," ").trim().slice(0,120);if(!raw)return;if(/^(c\.?\s*)?\d{4}년?(\s*[-–~]\s*\d{2,4})?년?$/.test(raw)){const o=extra.find(x=>x.id===id)||{id},m=raw.match(/\d{4}|\d{2}(?=년?$)/g),l=m[1]?`${m[0]}–${m[1].length===2?m[0].slice(0,2)+m[1]:m[1]}`:`${m[0]}년생`;await db.doc("works/"+id).set({...o,life:l});board();return toast(`작가 연도를 ${l}(으)로 넣었어요.`)}const o=extra.find(x=>x.id===id)||{id};
  await db.doc("works/"+id).set({...o,ra:raw,a:"",ae:"",ck:2,g:{...o.g,a:"",r:2}});tried.delete(id);const w=get(id);if(/[A-Za-z]/.test(raw))translator("en");auto()}
async function auto(){
  if(going||!db||!ready)return;const next=()=>picked().find(w=>wants(w)&&!tried.has(w.id));if(!next())return fillbox();
  going=true;for(let w;w=next();){tried.add(w.id);doing=picked().filter(x=>wants(x)&&!tried.has(x.id)).length+1;fillbox();try{await fillOne(w.id)}catch(e){console.warn("자동 작성",e)}}
  going=false;doing=0;board();fillbox()}
function wake(){if(picked().some(w=>lacks(w)&&w.en))translator("en")} // 클릭 직후에 불러야 번역 자료를 받을 수 있습니다.
$("again").onclick=()=>{tried.clear();artists.clear();for(const k of[...tr.keys()])tr.get(k).then(t=>t||tr.delete(k));wake();auto()};
const targets=()=>picked().filter(w=>lacks(w)||autod(w));
function fillbox(){const l=picked(),n=l.filter(autod).length,no=l.filter(lacks),noKo=l.some(w=>!HAN.test(w.ko||""));$("fillbox").hidden=!n&&!no.length;
  $("ftit").textContent=going?`글을 자동으로 쓰고 있어요. ${doing}점 남았어요`:n?`${n}점의 설명을 자동으로 썼어요`:`글이 덜 채워진 그림이 ${no.length}점 있어요`;
  const m=[];if(trNote==="load")m.push(`한국어 번역 자료를 받는 중이에요${noteP?` (${Math.round(noteP*100)}%)`:""}. 처음 한 번만 받으면 돼요.`);
  else if(noKo&&!going)m.push(trNote==="fail"?"번역 자료를 받지 못해서 제목 일부가 영어로 남았어요. 회사 네트워크에서 막혔을 수 있어요.":trNote==="none"?!isSecureContext?"http 주소에서는 크롬 번역이 막혀서 제목 일부가 영어로 남았어요. https 주소로 열면 번역돼요.":"이 브라우저에는 번역 기능이 없어서 제목 일부가 영어로 남았어요. 크롬을 최신으로 업데이트해 주세요.":"제목 일부를 번역하지 못했어요. ‘다시 채우기’를 눌러 주세요.");
    if(n)m.push("Artvee가 보내 준 글과 작가 기록, 그림의 색으로 썼어요. 더 채우려면 Artvee 그림 페이지에서 Ctrl+A, Ctrl+C를 누르고 이 화면에서 Ctrl+V를 누르세요. 맞는 그림에 작가와 설명이 들어가요.");
  if(l.some(w=>w.g?.r===1)&&!going)m.push("작가 정보를 받지 못한 그림이 있어요. 인터넷 연결을 확인하고 ‘다시 채우기’를 눌러 주세요.");
  $("fnote").textContent=m.join(" ");$("again").hidden=going||!l.some(wants)}
const tag=w=>w.u||w.id;
const reqText=l=>`아래 그림 ${l.length}점을 회사 로비 사이니지에 띄울 거예요. 그림마다 한국어 제목, 작가, 설명을 써 주세요.
- 설명은 ‘~습니다’ 말투로 170~200자, 줄을 나누지 않고 한 문단으로 이어서 써 주세요. 그림의 장면, 색과 분위기, 작가 소개를 넣고, 제목을 되풀이하며 시작하지 마세요.
- 확인할 수 없는 사실은 지어내지 말고 그 칸을 비워 주세요. 작가를 모르면 ‘미상’이라고 쓰지 말고 비워 주세요.
- 다른 말 없이 아래 형식 그대로, 번호표([ ] 안의 글자)를 바꾸지 말고 답해 주세요.

[번호표]
제목: 한국어 제목
작가: 한국어 이름 (나라, 태어난 해–세상을 떠난 해)
설명: 설명 문장

그림 목록
${l.map(w=>`[${tag(w)}] ${w.en||w.ko}${w.a?` / 작가: ${w.a}`:""}${src(w)?` / ${src(w)}`:""}`).join("\n")}`;
$("freq").onclick=()=>navigator.clipboard.writeText(reqText(targets())).then(()=>{$("fmsg").hidden=false;$("fmsg").textContent="요청을 복사했어요. 클로드 채팅에 붙여 넣어 주세요."},()=>toast("복사하지 못했어요. 브라우저의 복사 권한을 확인해 주세요."));
function answers(t){const out=new Map();let c=null,f="";
  for(const raw of t.replace(/\r/g,"").split("\n")){const s=raw.replace(/\*\*|^#+\s*|^>\s?/g,"").trim(),m=/^(?:[-*]\s*)?\[([^\]\s]+)\]/.exec(s);
    if(m){c={};f="";out.set(m[1].toLowerCase(),c);continue}
    if(!c||/^```/.test(s))continue;const k=/^(?:[-*]\s*)?(제목|작가|연도|설명)\s*[:：]\s*(.*)$/.exec(s);
    if(k){f=k[1];c[f]=k[2].trim()}else if(f==="설명"&&s)c[f]+=(c[f]?" ":"")+s}
  return out}
async function fillIn(t){
  const A=answers(t),l=targets(),done=[],no=[];$("fmsg").hidden=false;
  for(const w of l){const r=A.get(tag(w).toLowerCase());if(!r||!["제목","작가","연도","설명"].some(k=>r[k])){no.push(w.ko);continue}
    // 이미 적어 둔 내용은 바꾸지 않고 빈 곳만 채웁니다.
    const o=extra.find(x=>x.id===w.id)||{id:w.id},c=(v,n)=>(v||"").slice(0,n);
    try{await db.doc("works/"+w.id).set({...o,ko:mine(w,"ko")?w.ko:c(r.제목,80)||w.ko,a:mine(w,"a")?w.a:c(r.작가,80)||w.a||"",y:mine(w,"y")?w.y:c(r.연도,40)||w.y||"",d:mine(w,"d")?w.d:formal(c(r.설명,1500))||w.d||""});done.push(w.ko)}catch{no.push(w.ko)}}
  const msg=done.length?`${done.length}점을 채웠어요.${no.length?` 답에서 찾지 못한 그림: ${no.join(", ")}`:""}`:"붙여 넣은 글에서 그림 설명을 찾지 못했어요. 받은 답 전체를 복사했는지 확인해 주세요.";
  $("fmsg").textContent=msg;board();toast(msg)}
$("fans").oninput=()=>{const v=$("fans").value;if(v.trim().length<20)return;$("fans").value="";fillIn(v)};
// ---- 원본 넣기: Artvee에서 받은 파일들을 한꺼번에 받아 고른 그림에 맞춥니다.
const lack=()=>picked().filter(needs);
let shut=null; // Artvee가 그림 파일 읽기를 막는지: null=모름
try{const v=localStorage.getItem("sebang-artvee-files");if(v)shut=v==="shut"}catch{}
// 화면에 뜨는 그림을 파일로도 읽을 수 있는지 한 번 확인합니다.
let probing=null;
function probe(u){return probing||=(async()=>{try{const r=await fetch(u,{credentials:"same-origin"});if(r.ok)shut=false}catch{shut=navigator.onLine?true:shut}
  try{if(shut!==null)localStorage.setItem("sebang-artvee-files",shut?"shut":"open")}catch{}
  notice();return shut})()}
function notice(){const n=lack().length;$("orig").hidden=!(shut&&n&&assets);$("orig").textContent=`원본 넣기 (${n}점)`;$("anote").hidden=!shut;$("borig").hidden=$("orig").hidden;$("borig").textContent=$("orig").textContent}
let files=[],pair=new Map(),opened=new Set(),sizeOf=new Map(),after=null;
const nums=s=>[...String(s).matchAll(/\d{3,}/g)].map(m=>m[0]);
const pid=w=>[w.big,w.remote].map(u=>/\/(\d{3,})[a-z]*(?:-\d+x\d+)?\.\w+(?:$|\?)/i.exec(u||"")?.[1]).filter(Boolean);
function match(){
  const L=lack(),F=files.filter(f=>![...pair.values()].some(p=>p.f===f)),W=()=>L.filter(w=>!pair.has(w.id)),take=(w,f,how)=>{pair.set(w.id,{f,how});F.splice(F.indexOf(f),1)};
  // 1) 파일 번호가 같으면 2) 파일 이름에 제목이 들어 있으면 3) 가로세로 비율이 가장 비슷하면
  for(const w of W()){const n=pid(w),l=F.filter(f=>nums(f.name).some(x=>n.includes(x)));if(l.length===1)take(w,l[0],"id")}
  const name=[];for(const w of W()){const t=[...new Set([...(w.u||"").split("-"),...words(w.te||w.en)])].filter(x=>x.length>2&&!/^\d+$/.test(x));if(t.length>1)for(const f of F){const s=new Set(words(f.name.replace(/\.\w+$/,"").replace(/_/g," "))),k=t.filter(x=>s.has(x)).length/t.length;if(k>=.6)name.push([k,w,f])}}
  name.sort((a,b)=>b[0]-a[0]);for(const[k,w,f]of name)if(!pair.has(w.id)&&F.includes(f)&&!name.some(n=>n[0]===k&&(n[1]===w)!==(n[2]===f)&&!pair.has(n[1].id)&&F.includes(n[2])))take(w,f,"name");
  const near=[];for(const w of W())for(const f of F){const d=Math.abs(Math.log(f.r/(sizeOf.get(w.id)||w.ar)));if(d<.03)near.push([d,w,f])}
  near.sort((a,b)=>a[0]-b[0]);for(const[,w,f]of near)if(!pair.has(w.id)&&F.includes(f))take(w,f,"ratio");
}
function needBox(){
  const L=lack(),left=L.filter(w=>!pair.has(w.id));
  $("ntitle").textContent=L.length?`원본 그림 넣기 · ${L.length}점`:"원본이 모두 들어갔어요";$("nwork").hidden=!L.length;$("nend").hidden=!!L.length;
  const todo=left.filter(w=>src(w)),next=todo.find(w=>!opened.has(w.id));
  $("nopen").disabled=!todo.length;$("nopen").textContent=next?`다음 그림 열기 (${todo.filter(w=>opened.has(w.id)).length+1} / ${todo.length})`:todo.length?"처음부터 다시 열기":"모두 파일이 있어요";
  $("nlist").replaceChildren(...L.map(w=>{const p=pair.get(w.id),i=el("img",{alt:"",src:thumb(w)});i.onload=()=>sizeOf.set(w.id,i.naturalWidth/i.naturalHeight);
    const s=el("select",{onchange:()=>{const f=files[+s.value],o=pair.get(w.id);if(!f)pair.delete(w.id);else{const other=[...pair].find(([k,v])=>v.f===f&&k!==w.id)?.[0];if(other)o?pair.set(other,{f:o.f,how:"hand"}):pair.delete(other);pair.set(w.id,{f,how:"hand"})}needBox();$("nlist").querySelector(`[data-w="${CSS.escape(w.id)}"] select`)?.focus()}},el("option",{value:-1,textContent:"파일 없음"}),...files.map((f,n)=>el("option",{value:n,textContent:f.name})));
    s.value=p?files.indexOf(p.f):-1;s.disabled=!files.length;s.setAttribute("aria-label",`${w.ko}에 넣을 파일`);
    const li=el("li",{},i,p?el("img",{alt:"넣을 파일",src:p.f.url}):el("span",{className:"gap",textContent:"파일 없음"}),el("div",{},el("b",{textContent:`${ids.indexOf(w.id)+1}. ${w.ko}`}),el("p",{className:p?.how==="ratio"?"see":"",textContent:p?(p.how==="ratio"?"모양이 비슷해서 골랐어요. 같은 그림인지 봐 주세요.":`${p.f.w}×${p.f.h}`):opened.has(w.id)?"페이지를 열었어요. 파일을 받아 넣어 주세요.":"아직 파일이 없어요."}),s),...(src(w)?[el("a",{className:"btn",href:src(w),target:"_blank",rel:"noopener",textContent:"Artvee 열기",onclick:()=>{opened.add(w.id);setTimeout(needBox)}})]:[]));li.dataset.w=w.id;return li}));
  const free=files.filter(f=>![...pair.values()].some(p=>p.f===f));$("nfree").hidden=!free.length;$("nfree").textContent=`맞는 그림을 찾지 못한 파일: ${free.map(f=>f.name).join(", ")}. 그림 옆 목록에서 직접 고를 수 있어요.`;
  $("nsave").disabled=!pair.size;$("nsave").textContent=pair.size?`${pair.size}점 넣기`:"넣기"}
function needOpen(then){after=then||null;files.forEach(f=>URL.revokeObjectURL(f.url));files=[];pair.clear();opened.clear();$("nerr").hidden=true;needBox();$("need").showModal()}
async function addFiles(l){const bad=[];$("nerr").hidden=true;for(const f of l){if(files.some(x=>x.name===f.name&&x.file.size===f.size))continue;const b=/\.(jpe?g|png|webp)$/i.test(f.name)?await createImageBitmap(f).catch(()=>null):null;if(!b){bad.push(f.name);continue}files.push({file:f,name:f.name,w:b.width,h:b.height,r:b.width/b.height,url:URL.createObjectURL(f)});b.close()}
  match();needBox();if(bad.length){$("nerr").hidden=false;$("nerr").textContent=`그림으로 열 수 없는 파일이에요: ${bad.join(", ")}`}}
$("nfile").onchange=()=>{const l=[...$("nfile").files];$("nfile").value="";addFiles(l)};
$("need").ondragover=e=>{if([...e.dataTransfer.types].includes("Files")){e.preventDefault();$("ndrop").classList.add("over")}};$("need").ondragleave=()=>$("ndrop").classList.remove("over");
$("need").ondrop=e=>{e.preventDefault();$("ndrop").classList.remove("over");addFiles([...e.dataTransfer.files])};
// 창 밖에 떨어뜨린 파일 때문에 페이지가 바뀌지 않게 합니다.
for(const t of["dragover","drop"])addEventListener(t,e=>{if([...e.dataTransfer?.types||[]].includes("Files")&&!e.target.closest?.("input"))e.preventDefault()});
$("nopen").onclick=()=>{const l=lack().filter(w=>!pair.has(w.id)&&src(w));let w=l.find(w=>!opened.has(w.id));if(!w){l.forEach(x=>opened.delete(x.id));w=l[0]}if(!w)return;opened.add(w.id);window.open(src(w),"_blank","noopener");needBox()};
$("nsave").onclick=async()=>{$("nsave").disabled=true;let n=0;
  try{for(const[id,p]of[...pair]){$("nsave").textContent=`${++n} / ${pair.size+n-1} 넣는 중`;const type=EXT[p.f.name.split(".").pop().toLowerCase()],up=await assets.upload(p.f.file,{type}),o=extra.find(x=>x.id===id)||{id};
      await db.doc("works/"+id).set({...o,blob:up.id,ext:type.split("/")[1].replace("jpeg","jpg"),ar:+p.f.r.toFixed(3),...(autod(o)?{g:{...o.g,r:o.g.r||2}}:{})});if(o.blob)assets.delete(o.blob).catch(()=>{});
      tried.delete(id);pair.delete(id);files=files.filter(f=>f!==p.f)}}
  catch{$("nerr").hidden=false;$("nerr").textContent="저장하지 못한 그림이 있어요. 인터넷 연결을 확인하고 다시 해 주세요."}
  needBox();notice();auto()};
$("nclose").onclick=$("nok").onclick=()=>$("need").close();
$("nzip").onclick=()=>{$("need").close();$("zip").click()};$("nbzip").onclick=()=>{$("need").close();page(true);$("bzip").click()};
$("npart").onclick=()=>{const f=after;$("need").close();f?.()};
$("orig").onclick=$("borig").onclick=()=>needOpen();
// 내려받기 전에 원본이 필요한 그림이 있는지 먼저 봅니다. 필요하면 원본 넣기를 엽니다.
async function gate(go){const l=lack();if(!l.length||!assets)return true;probing=null;if(!await probe(l[0].remote))return true;
  needOpen(go);$("npart").hidden=l.length===picked().length;return false}
// ---- 요청 일정: 날짜마다 요청한 사람, 내용, 파일을 서버에 보관합니다.
let asks=[],pm=new Date().toLocaleDateString("sv").slice(0,7),rq=null,rf=[],rdel=[];
const today=()=>new Date().toLocaleDateString("sv"),WD=["일","월","화","수","목","금","토"];
const okAsk=a=>a&&/^\d{4}-\d\d-\d\d$/.test(a.date||"")&&Array.isArray(a.files);
const size2=n=>n>=1048576?(n/1048576).toFixed(1)+"MB":Math.max(1,Math.round(n/1024))+"KB";
const dayName=d=>{const x=new Date(d+"T00:00");return`${x.getMonth()+1}월 ${x.getDate()}일 (${WD[x.getDay()]})`};
function planMove(n){const d=new Date(+pm.slice(0,4),+pm.slice(5)-1+n,1);pm=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;plan()}
const NOFILES=document.documentElement.dataset.files==="off";
const hasFiles=e=>[...e.dataTransfer?.types||[]].includes("Files");
function plan(){
  if($("plan").hidden)return;const y=+pm.slice(0,4),m=+pm.slice(5),first=new Date(y,m-1,1).getDay(),days=new Date(y,m,0).getDate(),T=today();
  $("pname").textContent=`${y}년 ${m}월`;const L=asks.filter(a=>a.date.startsWith(pm)).sort((a,b)=>a.date.localeCompare(b.date)||(a.at||0)-(b.at||0));
  const open=L.filter(a=>!a.done).length;$("psum").textContent=L.length?`요청 ${L.length}건 · 남은 일 ${open}건`:"이달에는 요청이 없어요";
  $("cal").replaceChildren(...WD.map(d=>el("div",{className:"wd",textContent:d})),...Array.from({length:first},()=>el("div",{className:"out"})),...Array.from({length:days},(_,i)=>{
    const d=`${pm}-${String(i+1).padStart(2,"0")}`,l=L.filter(a=>a.date===d),add=el("button",{className:"dn",textContent:i+1,onclick:()=>reqOpen(null,d)});add.setAttribute("aria-label",`${dayName(d)}에 요청 추가${l.length?`, 요청 ${l.length}건 있음`:""}`);
    const c=el("div",{className:"day"+(d===T?" now":"")},add,...l.map(a=>{const b=el("button",{className:"rq"+(a.done?" fin":""),onclick:()=>reqOpen(a.id)},el("b",{textContent:a.who||"이름 없음"}),el("span",{textContent:a.text||(a.files[0]?.name??"")}),...(a.files.length?[el("small",{textContent:`파일 ${a.files.length}개`})]:[]));b.title=a.text||"";return b}));
    c.onclick=e=>{if(e.target===c)reqOpen(null,d)};
    c.ondragover=e=>{if(!NOFILES&&hasFiles(e)){e.preventDefault();c.classList.add("over")}};c.ondragleave=e=>{if(!c.contains(e.relatedTarget))c.classList.remove("over")};
    c.ondrop=e=>{e.preventDefault();c.classList.remove("over");const f=[...e.dataTransfer.files];if(f.length&&!NOFILES)reqOpen(null,d,f)};
    return c}),...Array.from({length:(7-(first+days)%7)%7},()=>el("div",{className:"out"})));
  const by=new Map();L.forEach(a=>{const w=a.who||"이름 없음";by.set(w,(by.get(w)||0)+1)});
  $("plh").textContent=`${m}월 요청 목록`;$("pwho").textContent=[...by].sort((a,b)=>b[1]-a[1]).map(([w,n])=>`${w} ${n}건`).join(", ");
  $("plist").replaceChildren(...L.map(a=>{const chk=el("input",{type:"checkbox",checked:!!a.done,onchange:()=>saveAsk({...a,done:chk.checked}).catch(()=>{chk.checked=!!a.done;toast("저장하지 못했어요.")})});
    return el("li",{className:a.done?"fin":""},el("span",{className:"pd",textContent:dayName(a.date)}),el("b",{textContent:a.who||"이름 없음"}),el("div",{},el("p",{textContent:a.text||""}),...a.files.map(fileRow)),el("label",{},chk,"완료"),el("button",{textContent:"고치기",onclick:()=>reqOpen(a.id)}))}));
}
let rfrom;const saveAsk=(a,from)=>db.doc("asks/"+a.id).set(a,from);
// 그림과 PDF만 새 탭에서 열고, 나머지는 내려받습니다.
function fileRow(f){const u=UP(f.id),view=/^(image\/(jpeg|png|webp|gif)|application\/pdf)$/.test(f.type||"");
  if(!u)return el("p",{className:"fr",textContent:`${f.name} (파일을 찾지 못했어요)`});
  return el("p",{className:"fr"},...(view?[el("a",{href:u,target:"_blank",rel:"noopener",textContent:f.name})]:[el("a",{href:u,download:f.name,textContent:f.name})]),` ${size2(f.size)} `,...(view?[el("a",{href:u,download:f.name,textContent:"내려받기"})," "]:[]),...(canConv(f)?[el("button",{type:"button",className:"tosize",textContent:"사이즈 바꾸기",onclick:()=>{if($("req").open)$("req").close();convFrom(f)}})]:[]))}
function reqFiles(){$("rfiles").replaceChildren(...rf.map(f=>{const x=el("button",{type:"button",textContent:"빼기",onclick:()=>{rf=rf.filter(y=>y!==f);if(f.id)rdel.push(f.id);reqFiles()}});x.setAttribute("aria-label",`${f.name} 빼기`);return el("li",{},f.id?fileRow(f):el("p",{className:"fr",textContent:`${f.name} ${size2(f.size)}`}),x)}))}
function reqAdd(l){if(NOFILES)return;const big=[...l].filter(f=>f.size>200*1048576);for(const f of l)if(f.size<=200*1048576&&!rf.some(x=>x.name===f.name&&x.size===f.size))rf.push({name:f.name,size:f.size,type:f.type,file:f});reqFiles();$("rerr").hidden=!big.length;$("rerr").textContent=`200MB가 넘는 파일은 넣을 수 없어요: ${big.map(f=>f.name).join(", ")}`}
function reqOpen(id,date,files){
  if(!db)return toast("기록을 저장할 수 없는 화면이에요.");const a=id?asks.find(x=>x.id===id):null;rq=a?a.id:null;rfrom=a?STORE.base("asks/"+a.id):0;rf=a?a.files.map(f=>({...f})):[];rdel=[];
  $("rtitle").textContent=a?"요청 고치기":"요청 추가";$("rdate").value=a?.date||date||(today().startsWith(pm)?today():pm+"-01");$("rwho").value=a?.who||"";$("rtext").value=a?.text||"";$("rdone").checked=!!a?.done;
  $("whos").replaceChildren(...[...new Set(asks.map(x=>x.who).filter(Boolean))].map(w=>el("option",{value:w})));$("rdel").hidden=!a;$("rdel").textContent="삭제";$("rerr").hidden=true;reqFiles();if(files)reqAdd(files);$("req").showModal();if(!a)$("rwho").focus()}
$("rfile").onchange=()=>{const l=[...$("rfile").files];$("rfile").value="";reqAdd(l)};
$("req").ondragover=e=>{if(!NOFILES&&hasFiles(e)){e.preventDefault();$("rdrop").classList.add("over")}};$("req").ondragleave=()=>$("rdrop").classList.remove("over");
$("req").ondrop=e=>{e.preventDefault();$("rdrop").classList.remove("over");if(hasFiles(e))reqAdd([...e.dataTransfer.files])};
$("rform").onsubmit=async e=>{e.preventDefault();const who=$("rwho").value.trim(),text=$("rtext").value.trim(),date=$("rdate").value,err=t=>{$("rerr").textContent=t;$("rerr").hidden=false};
  if(!/^\d{4}-\d\d-\d\d$/.test(date))return err("날짜를 골라 주세요.");if(!who)return err("요청한 사람을 적어 주세요.");if(!text&&!rf.length)return err("요청 내용을 "+(NOFILES?"적어 주세요.":"적거나 파일을 넣어 주세요."));
  const up=[];$("rsave").disabled=true;$("rsave").textContent="저장 중";
  try{const files=[];for(const f of rf){if(f.id){files.push({id:f.id,name:f.name,size:f.size,type:f.type});continue}const u=await assets.upload(f.file);up.push(u.id);files.push({id:u.id,name:f.name,size:f.size,type:f.type||""})}
    const old=asks.find(x=>x.id===rq),id=rq||"r"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    await saveAsk({at:Date.now(),...old,id,date,who,text,done:$("rdone").checked,files},rfrom);for(const x of rdel)assets.delete(x).catch(()=>{});
    if(up.length)navigator.storage?.persist?.().catch(()=>{});pm=date.slice(0,7);$("req").close();plan();toast("요청을 저장했어요.")}
  catch(e){for(const x of up)assets.delete(x).catch(()=>{});err(e?.code==="conflict"?"다른 사람이 먼저 고친 요청이에요. 내용을 복사해 두고 창을 닫았다가 다시 열어 주세요.":e?.code==="full"?"저장소 사용량이 다 찼어요. 관리하는 분께 알려 주세요.":"저장하지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.")}
  $("rsave").disabled=false;$("rsave").textContent="저장"};
$("rno").onclick=()=>$("req").close();
$("rdel").onclick=async()=>{if($("rdel").textContent!=="정말 삭제하기"){$("rdel").textContent="정말 삭제하기";return}const a=asks.find(x=>x.id===rq);try{await db.doc("asks/"+rq).delete();for(const f of a?.files||[])assets.delete(f.id).catch(()=>{});$("req").close();toast("요청을 삭제했어요.")}catch{toast("삭제하지 못했어요.")}};
$("pprev").onclick=()=>planMove(-1);$("pnext").onclick=()=>planMove(1);$("pnow").onclick=()=>{pm=today().slice(0,7);plan()};$("padd").onclick=()=>reqOpen();
$("psend").onclick=async()=>{if(!asks.length)return toast("보낼 요청이 없어요.");try{await downloads.save({filename:`세방_사이니지_요청일정_${today()}.zip`,data:await STORE.out(true)});toast((NOFILES?"요청 일정을":"요청 일정과 파일을")+" 저장했어요. 받은 사람은 ‘백업 불러오기’로 열면 돼요.")}catch{toast("저장하지 못했어요.")}};
$("pget").onclick=()=>$("bkfile").click();
// ---- 사이즈 바꾸기: PPT, PDF, 그림을 쪽마다 정해진 크기의 PNG로 바꿉니다. 파일은 이 화면 안에서만 다룹니다.
const CSZ=[["lobby","로비 사이니지",1600,1800],["lift","엘리베이터",1501,2126],["own","직접 입력",0,0]],CMODE=[["fit","전체 보이기"],["fill","꽉 채우기"],["stretch","늘려 맞추기"]],CTYPE=[["png","PNG"],["jpg","JPG"]];
const cv={size:"lobby",w:1600,h:1800,mode:"fit",type:"png",list:[],job:0,out:false};
const CEXT=/\.(pptx|ppsx|pdf|png|jpe?g|webp|gif|bmp)$/i,canConv=f=>CEXT.test(f.name||"");
const cdim=()=>[cv.w,cv.h],ext=()=>cv.type.toUpperCase();
const lib=(id,name)=>new Promise((ok,no)=>{if(window[name])return ok(window[name]);const s=document.createElement("script");s.src=`/lib/${id.slice(4)}.js`;s.onload=()=>window[name]?ok(window[name]):no(Error("lib"));s.onerror=()=>{s.remove();no(Error("lib"))};document.head.append(s)});
const LONG=3840;
// 그림을 놓을 자리. 비율이 거의 같으면 가는 여백이 생기지 않게 채웁니다.
function spot(p,W,H,iw=p.w,ih=p.h){const near=Math.abs(iw/ih/(W/H)-1)<.012;let w,h;
  if(cv.mode==="stretch"){w=W;h=H}else{const s=cv.mode==="fill"||near?Math.max(W/iw,H/ih):Math.min(W/iw,H/ih);w=iw*s;h=ih*s}
  w*=p.z;h*=p.z;const rx=Math.abs(W-w)/2,ry=Math.abs(H-h)/2;return{w,h,rx,ry,x:(W-w)/2+p.x*rx,y:(H-h)/2+p.y*ry}}
function cpaint(g,p,im,W,H){const r=spot(p,W,H);{const[t,b,l,q]=p.edge,x=Math.round(r.x+r.w/2),y=Math.round(r.y+r.h/2);if(r.h<H-1){g.fillStyle=t;g.fillRect(0,0,W,y);g.fillStyle=b;g.fillRect(0,y,W,H-y)}if(r.h>=H-1||r.w<W-1){const o=r.h>=H-1?[0,H]:[Math.round(r.y),Math.round(r.h)];g.fillStyle=l;g.fillRect(0,o[0],x,o[1]);g.fillStyle=q;g.fillRect(x,o[0],W-x,o[1])}}
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.drawImage(im,r.x,r.y,r.w,r.h)}
const asData=async u=>{const b=await(await fetch(u)).blob();return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)})};
const cvs=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
// 슬라이드 화면을 그림으로: 필요한 파일을 모두 안에 넣은 SVG를 거쳐 캔버스에 그립니다.
async function domToCanvas(node,w,h,W,H,css){
  const c=node.cloneNode(true);c.style.cssText=`all:initial;display:block;position:relative;width:${w}px;height:${h}px;overflow:hidden`;const src=[...node.querySelectorAll("canvas")];
  [...c.querySelectorAll("canvas")].forEach((x,i)=>{const im=document.createElement("img");im.src=src[i].toDataURL();im.style.cssText=x.style.cssText;x.replaceWith(im)});
  for(const v of c.querySelectorAll("video,audio,script,iframe,object"))v.remove();
  let s=new XMLSerializer().serializeToString(c);for(const u of new Set(s.match(/blob:[^"'()\s&<>]+/g)||[]))s=s.replaceAll(u,await asData(u).catch(()=>""));
  const im=new Image();im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${w} ${h}">${css?`<style>${css}</style>`:""}<foreignObject x="0" y="0" width="${w}" height="${h}">${s}</foreignObject></svg>`);await im.decode();
  const o=cvs(W,H),g=o.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,W,H);g.drawImage(im,0,0,W,H);return o}
// PPT가 쓰는 글꼴 가운데 이 컴퓨터에 없는 것을 찾습니다. 세방고딕과 Pretendard는 이 사이트에 들어 있습니다.
const OWNF=[[/^(세방고딕|sebang\s*gothic)/i,"Sebang Gothic"],[/^pretendard$/i,"Pretendard"]];
async function pptFonts(buf){const z=await JSZip.loadAsync(buf),use=new Set();for(const f of z.file(/^ppt\/(slides|slideLayouts|slideMasters)\/[^/]+\.xml$/))for(const m of(await f.async("string")).matchAll(/<a:(?:latin|ea) typeface="([^"+][^"]*)"/g))use.add(m[1]);
  for(const f of z.file(/^ppt\/theme\/theme1\.xml$/))for(const m of(await f.async("string")).matchAll(/<a:(?:latin|ea) typeface="([^"+][^"]*)"/g))use.add(m[1]);
  const g=cvs(1,1).getContext("2d"),T="가나다라 한글 ABCgjW 1234",w=f=>{g.font="60px "+f;return g.measureText(T).width},gone=[],own=[];
  for(const n of use){const o=OWNF.find(x=>x[0].test(n));const q=JSON.stringify(n.replace(/&amp;/g,"&"));if(["monospace","serif","sans-serif"].every(b=>w(`${q}, ${b}`)===w(b))){if(o)own.push([n,o[1]]);else gone.push(n)}else if(o)own.push([n,o[1]])}
  let css="";for(const[n,fam]of own)for(const s of document.styleSheets)for(const r of s.cssRules)if(r instanceof CSSFontFaceRule&&r.style.getPropertyValue("font-family").replace(/["']/g,"")===fam){const t=r.cssText.replace(/font-family:\s*[^;]+;/,`font-family:${JSON.stringify(n)};`);css+=t}
  for(const u of new Set([...css.matchAll(/url\("?([^")]+\.woff2)"?\)/g)].map(m=>m[1]))){const b=await(await fetch(u)).blob();css=css.replaceAll(u,await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no(r.error);r.readAsDataURL(b)}))}
  return{gone,css}}
async function readPptx(f,add,step){
  const L=await lib("lib-pptx","PPTXLIB"),buf=await f.arrayBuffer(),{gone,css}=await pptFonts(buf).catch(()=>({gone:[],css:""}));let st=null;if(css){st=document.createElement("style");st.textContent=css;document.head.append(st);const fams=[...document.fonts].map(x=>x.family);await Promise.all([...new Set(fams)].map(x=>document.fonts.load(`40px ${x}`,"가A1").catch(()=>{})))}
  const box=document.createElement("div");let v=null;
  try{v=await L.PptxViewer.open(buf,box,{renderMode:"slide",externalMedia:"block",zipLimits:{...L.RECOMMENDED_ZIP_LIMITS,maxEntryUncompressedBytes:200*1048576,maxTotalUncompressedBytes:800*1048576,maxMediaBytes:600*1048576}});
    const w=v.slideWidth,h=v.slideHeight,k=LONG/Math.max(w,h),n=v.slideCount;
    for(let i=0;i<n;i++){step(i+1,n);const q=document.createElement("div");q.style.cssText=`all:initial;display:block;position:fixed;left:-99999px;top:0;width:${w}px;height:${h}px`;document.body.append(q);let hd=null;
      try{hd=v.renderSlideToContainer(i,q,1);await hd?.ready;await Promise.all([...q.querySelectorAll("img")].map(x=>x.decode().catch(()=>{})));await rest(q.querySelector("canvas")||q.querySelector("[_echarts_instance_]")?1500:60);
        await add(await domToCanvas(q,w,h,Math.round(w*k),Math.round(h*k),css),i+1,n)}finally{hd?.dispose?.();q.remove()}}
  }finally{v?.destroy?.();st?.remove()}
  return gone}
async function readPdf(f,add,step){
  const L=await lib("lib-pdf","PDFLIB"),K=await(await fetch("/lib/pdfk.json")).json();class Pack{async fetch({filename}){const d=K[filename];if(!d)throw Error("none "+filename);return Uint8Array.from(atob(d),c=>c.charCodeAt(0))}}
  const t=L.getDocument({data:new Uint8Array(await f.arrayBuffer()),BinaryDataFactory:Pack,cMapUrl:"k/",cMapPacked:true,standardFontDataUrl:"k/",wasmUrl:"k/",useWorkerFetch:false,useSystemFonts:true,verbosity:0});
  try{const d=await t.promise;for(let i=1;i<=d.numPages;i++){step(i,d.numPages);const p=await d.getPage(i),a=p.getViewport({scale:1}),vp=p.getViewport({scale:LONG/Math.max(a.width,a.height)}),c=cvs(Math.round(vp.width),Math.round(vp.height));await p.render({canvas:c,canvasContext:c.getContext("2d"),viewport:vp,background:"#fff"}).promise;await add(c,i,d.numPages);p.cleanup()}}finally{t.destroy()}
  return[]}
async function readPic(f,add){const b=await createImageBitmap(f),k=Math.min(1,6000/Math.max(b.width,b.height)),c=cvs(Math.round(b.width*k),Math.round(b.height*k));c.getContext("2d").drawImage(b,0,0,c.width,c.height);b.close();await add(c,1,1)}
// 네 가장자리마다 가장 많이 나온 색. 여백이 그림과 이어져 보이게 합니다.
function edgeOf(c){const s=cvs(60,60),g=s.getContext("2d",{willReadFrequently:true});g.fillStyle="#fff";g.fillRect(0,0,60,60);g.drawImage(c,0,0,60,60);const D=g.getImageData(0,0,60,60).data;return[(x,y)=>y<1,(x,y)=>y>58,x=>x<1,x=>x>58].map(on=>{const m={};for(let y=0;y<60;y++)for(let x=0;x<60;x++)if(on(x,y)){const i=(y*60+x)*4,k=[D[i]>>4,D[i+1]>>4,D[i+2]>>4].join(),o=m[k]||=[0,0,0,0];o[0]++;for(let j=0;j<3;j++)o[j+1]+=D[i+j]}
  const o=Object.values(m).sort((a,b)=>b[0]-a[0])[0];return"#"+[1,2,3].map(j=>Math.round(o[j]/o[0]).toString(16).padStart(2,"0")).join("")})}
const cnote=(t,bad)=>{$("cstate").textContent=t;$("cstate").classList.toggle("err",!!bad)};
let cq=Promise.resolve();
function convAdd(l){for(const f of l)cq=cq.then(()=>convOne(f)).catch(()=>{});return cq}
async function convOne(f){
  const base=f.name.replace(/\.[^.]+$/,""),k=/\.(pptx|ppsx)$/i.test(f.name)?"ppt":/\.pdf$/i.test(f.name)?"pdf":CEXT.test(f.name)||/^image\//.test(f.type||"")?"pic":"";
  if(!k)return cwarn(`‘${f.name}’은(는) 바꿀 수 없는 형식이에요. ${/\.ppt$/i.test(f.name)?"예전 PPT 형식이라서, 파워포인트에서 PDF로 저장해 넣어 주세요.":"PPTX, PDF, PNG, JPG 파일을 넣어 주세요."}`);
  cv.job++;convTools();
  const add=async(c,i,n)=>{const s=900/Math.max(c.width,c.height,900),t=cvs(Math.max(1,Math.round(c.width*s)),Math.max(1,Math.round(c.height*s))),g=t.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(c,0,0,t.width,t.height);
      const p={id:"c"+Math.random().toString(36).slice(2),base,i,n,k,w:c.width,h:c.height,edge:edgeOf(c),thumb:t,z:1,x:0,y:0,blob:await png(c)};c.width=c.height=0;cv.list.push(p);$("clist").append(card2(p));convTools()},
    step=(i,n)=>cnote(`‘${f.name}’ ${n}장 중 ${i}장째 여는 중`);
  cnote(`‘${f.name}’ 여는 중`);
  try{const gone=await(k==="ppt"?readPptx:k==="pdf"?readPdf:readPic)(f,add,step);if(gone?.length)cwarn(`‘${f.name}’에 쓰인 글꼴 ${gone.slice(0,6).map(x=>`‘${x}’`).join(", ")}이(가) 이 컴퓨터에 없어서 다른 글꼴로 보여요. 이 파일은 PDF로 받아서 넣어 주세요.`)}
  catch(e){console.warn("사이즈 바꾸기",e);cwarn(`‘${f.name}’을(를) 열지 못했어요. ${/password/i.test(e?.name+e?.message)?"비밀번호가 걸려 있어요. 비밀번호를 풀고 다시 넣어 주세요.":k==="ppt"?"파워포인트에서 PDF로 저장해 넣어 주세요.":"파일이 깨졌거나 지원하지 않는 형식일 수 있어요."}`)}
  cv.job--;cnote("");convTools()}
function cwarn(t){const li=el("li",{},el("span",{textContent:t}),el("button",{type:"button",textContent:"닫기",onclick:()=>li.remove()}));$("cwarn").append(li)}
const cards2=new Map();
function card2(p){
  const c=el("canvas",{tabIndex:0}),z=el("input",{type:"range",min:20,max:300,value:100}),zl=el("output",{textContent:"100%"}),name=`${p.base}${p.n>1?` ${p.i}장`:""}`;
  c.setAttribute("role","img");c.setAttribute("aria-label",`${name} 미리보기. 화살표 키로 위치를 옮길 수 있어요.`);z.setAttribute("aria-label",`${name} 크기`);
  const draw=()=>{const[W,H]=cdim(),k=Math.min(1,720/Math.max(W,H));c.width=Math.max(1,Math.round(W*k));c.height=Math.max(1,Math.round(H*k));cpaint(c.getContext("2d"),p,p.thumb,c.width,c.height);z.value=p.z*100;zl.textContent=Math.round(p.z*100)+"%";const r=spot(p,W,H),cut=r.w>W+2||r.h>H+2;st.textContent=cut?"일부가 잘려요":""},
    move=(dx,dy)=>{const r=spot(p,c.width,c.height),f=(v,d,m)=>m<1?0:Math.max(-1,Math.min(1,v+d/m));p.x=f(p.x,dx,r.rx);p.y=f(p.y,dy,r.ry);draw()},st=el("small",{className:"cut"});
  let at=null;c.onpointerdown=e=>{at=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!at)return;const k=c.width/c.clientWidth;move((e.clientX-at[0])*k,(e.clientY-at[1])*k);at=[e.clientX,e.clientY]};c.onpointerup=c.onpointercancel=()=>{at=null};
  c.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();move(d[0]*c.width*.01,d[1]*c.height*.01)}};
  z.oninput=()=>{p.z=z.value/100;draw()};
  const save=el("button",{type:"button",className:"sv",textContent:ext()+" 저장",onclick:async()=>{save.disabled=true;try{await downloads.save({filename:cname(p),data:await cout(p)})}catch{toast("저장하지 못했어요.")}save.disabled=false}}),
    li=el("li",{},c,el("b",{textContent:name}),st,el("div",{className:"zr"},z,zl),el("div",{className:"acts"},save,el("button",{type:"button",textContent:"처음대로",onclick:()=>{p.z=1;p.x=p.y=0;draw()}}),el("button",{type:"button",className:"same",textContent:"모두 적용",onclick:()=>{for(const q of cv.list){q.z=p.z;q.x=p.x;q.y=p.y}cdraw();toast("모든 장에 같은 크기와 위치를 적용했어요.")}}),el("button",{type:"button",textContent:"빼기",onclick:()=>{const i=cv.list.indexOf(p);cv.list.splice(i,1);cards2.delete(p.id);li.remove();convTools();toast(`「${name}」을(를) 뺐어요.`,"되돌리기",()=>{cv.list.splice(Math.min(i,cv.list.length),0,p);const n=card2(p);$("clist").insertBefore(n,$("clist").children[i]||null);convTools()})}})));
  cards2.set(p.id,draw);draw();return li}
const cdraw=()=>{for(const d of cards2.values())d()};
async function cout(p){const[W,H]=cdim(),b=await createImageBitmap(p.blob),c=cvs(W,H);cpaint(c.getContext("2d",{alpha:false}),p,b,W,H);b.close();const o=cv.type==="jpg"?await new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error("canvas")),"image/jpeg",.95)):await png(c);c.width=c.height=0;return o}
const cname=p=>`${p.base}${p.n>1?`_${String(p.i).padStart(2,"0")}`:""}_${cdim().join("x")}.${cv.type}`.replace(/[\\/:*?"<>|]/g,"-");
function convTools(){const n=cv.list.length;$("cset").hidden=!n;$("cclear").hidden=!n;$("czip").disabled=!n||cv.out||cv.job>0;if(!cv.out)$("czip").textContent=n>1?`${ext()} ${n}장 모두 내려받기`:`${ext()} 내려받기`;$("ctip").hidden=!cv.list.some(p=>p.k==="ppt");$("clist").classList.toggle("one",n<2);
  for(const b of $("clist").querySelectorAll(".sv"))b.textContent=ext()+" 저장";const seg=(id,l,key)=>$(id).replaceChildren(...l.map(([v,t,w,h])=>{const b=el("button",{type:"button",textContent:w?`${t} ${w}×${h}`:t,onclick:()=>{cv[key]=v;if(w){cv.w=w;cv.h=h}convTools();cdraw();$(id).querySelector("[aria-pressed=true]")?.focus()}});b.setAttribute("aria-pressed",cv[key]===v);return b}));
  seg("csize",CSZ,"size");seg("cmode",CMODE,"mode");seg("ctype",CTYPE,"type");$("cown").hidden=cv.size!=="own";if(document.activeElement!==$("cw"))$("cw").value=cv.w;if(document.activeElement!==$("ch"))$("ch").value=cv.h;}
for(const[id,k]of[["cw","w"],["ch","h"]])$(id).oninput=()=>{const v=Math.round(+$(id).value),ok=v>=100&&v<=6000;$("cerr").hidden=ok;if(ok){cv[k]=v;cdraw()}};
$("cfile").onchange=()=>{const l=[...$("cfile").files];$("cfile").value="";convAdd(l)};
$("conv").ondragover=e=>{if(hasFiles(e)){e.preventDefault();$("cdrop").classList.add("over")}};$("conv").ondragleave=e=>{if(!$("conv").contains(e.relatedTarget))$("cdrop").classList.remove("over")};
$("conv").ondrop=e=>{if(!hasFiles(e))return;e.preventDefault();$("cdrop").classList.remove("over");convAdd([...e.dataTransfer.files])};
$("cclear").onclick=()=>{const old=cv.list;cv.list=[];cards2.clear();$("clist").replaceChildren();$("cwarn").replaceChildren();convTools();toast(`${old.length}장을 모두 비웠어요.`,"되돌리기",()=>{cv.list=[...old,...cv.list];cards2.clear();$("clist").replaceChildren(...cv.list.map(card2));convTools()})};
$("czip").onclick=async()=>{const l=[...cv.list];if(!l.length)return;cv.out=true;convTools();
  try{if(l.length===1)await downloads.save({filename:cname(l[0]),data:await cout(l[0])});
    else{const z=new JSZip(),used=new Set();for(let i=0;i<l.length;i++){$("czip").textContent=`${l.length}장 중 ${i+1}장째`;let n=cname(l[i]),j=2;while(used.has(n))n=cname(l[i]).replace(/\.(png|jpg)$/,`_${j++}.$1`);used.add(n);z.file(n,await cout(l[i]),{compression:"STORE"})}
      await downloads.save({filename:`세방_사이즈변경_${cdim().join("x")}_${today()}.zip`,data:await z.generateAsync({type:"blob"})})}
    toast(`${cdim().join("×")} ${ext()} ${l.length}장을 저장했어요.`)}catch{toast("저장하지 못했어요. 장수를 줄여서 다시 해 주세요.")}
  cv.out=false;convTools()};
// 요청 일정에 넣어 둔 파일을 그대로 엽니다.
async function convFrom(f){try{const b=await(await fetch(UP(f.id))).blob();convAdd([new File([b],f.name,{type:f.type||b.type})]);$("conv").scrollIntoView({block:"nearest",behavior:"smooth"})}catch{toast("파일을 열지 못했어요.")}}
function page(b){const v=b===true?"board":b||"pick";$("board").hidden=v!=="board";$("pick").hidden=v!=="pick";$("plan").hidden=v!=="plan";document.body.classList.toggle("boarding",v==="board");document.body.classList.toggle("planning",v==="plan");for(const[n,k]of[["navp","pick"],["navb","board"],["navr","plan"]])$(n).setAttribute("aria-current",v===k?"page":"false");scrollTo(0,0);
  if(v==="board"){board();wake();auto()}else{cards.clear();pics2.clear();$("posters").replaceChildren()}if(v==="plan"){plan();convTools()}}
$("navr").onclick=()=>page("plan");
$("navp").onclick=()=>page(false);$("navb").onclick=()=>page(true);
$("q").oninput=wall;

let later=null;
merge();chips();wall();

{const n=new Date();month=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${n.getDate()>15?2:1}`;year=n.getFullYear()}
side();tray();
function offline(t){if(ready)return;local=ready=true;say(t);marks();tray()}
(async()=>{
  const use=n=>window.claude?.use?window.claude.use(n).catch(()=>null):Promise.resolve(null);
  use("downloads").then(d=>{downloads=d;$("zip").hidden=$("size").hidden=!d});
  const slow=setTimeout(()=>{if(!ready)say("저장된 목록을 불러오는 데 시간이 걸리고 있어요")},10000);
  try{const n=sessionStorage.getItem("signage-left");if(n){sessionStorage.removeItem("signage-left");setTimeout(()=>toast(`백업을 불러왔어요. 이 사이트는 요청 파일을 받지 않아서 파일 ${n}개는 빼고 글만 옮겼어요.`))}}catch{}
  addEventListener("signage-new",()=>{toast("사이트가 새 버전으로 바뀌었어요. 새로고침하면 적용돼요.","새로고침",()=>location.reload());clearTimeout(tm)});
  addEventListener("signage-net",e=>say(e.detail?"저장됨":"서버와 연결이 끊겼어요. 다시 연결하고 있어요"));
  db=await use("db");
  if(!db){clearTimeout(slow);return offline("이 화면에서만 유지돼요")}
  use("assets").then(a=>{assets=a;$("add").hidden=!a;if(later&&(later.edit?get(later.edit):a)){form(later.edit,later.v);later=null}});
  db.collection("works").onSnapshot(s=>{extra=s.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>(a.at||0)-(b.at||0));merge();chips();side();wall();tray();results();board();auto()},()=>toast("직접 추가한 그림을 불러오지 못했어요."));
  db.collection("asks").onSnapshot(s=>{asks=s.docs.map(d=>({...d.data(),id:d.id})).filter(okAsk);plan()},()=>{});
  db.collection("months").onSnapshot(s=>{lastMonths=s.docs;if(ready)return pull();clearTimeout(slow);readMonths();
    ready=true;say("저장됨");
    let k="";try{k=localStorage.getItem("sebang-period")||""}catch{}
    go(/^\d{4}-\d\d-[1-9]$/.test(k)&&!tabs.get(k)?.gone?k:[...months.keys()].sort().findLast(num)||(subs(month.slice(0,7)).includes(month)?month:subs(month.slice(0,7))[0]));auto()});
})();
}
