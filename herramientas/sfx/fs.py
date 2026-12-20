import sys,json,urllib.request,urllib.parse
q=sys.argv[1]; mx=sys.argv[2] if len(sys.argv)>2 else '3'
u='https://freesound.org/apiv2/search/text/?'+urllib.parse.urlencode({'query':q,'filter':f'duration:[0.1 TO {mx}] license:"Creative Commons 0"','fields':'id,name,duration,previews,num_downloads,avg_rating','sort':'rating_desc','page_size':6})
r=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'Authorization':'Token x'})))
for x in r['results']: print(x['id'],round(x['duration'],2),x['num_downloads'],round(x['avg_rating'],1),x['name'][:50],x['previews']['preview-hq-mp3'])
