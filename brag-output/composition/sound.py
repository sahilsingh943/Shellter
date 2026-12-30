"""Mixes the music and the sound effects into ../../<argument>. Times match index.html."""
import subprocess, sys, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
cues = [('mouseclick1.ogg', 2.86, 1.1), ('impactSoft_heavy_001.ogg', 2.98, .9), ('drop_001.ogg', 2.02, .5),
        ('card-slide-1.ogg', 4.74, .7), ('impactSoft_medium_001.ogg', 5.0, .5), ('card-slide-3.ogg', 6.24, .7), ('impactSoft_medium_001.ogg', 6.5, .5), ('card-slide-5.ogg', 7.74, .7), ('impactSoft_medium_001.ogg', 8.0, .5),
        ('drop_001.ogg', 10.0, .5), ('drop_002.ogg', 11.0, .6), ('drop_003.ogg', 12.0, .7), ('impactSoft_heavy_001.ogg', 13.5, .8),
        ('select_008.ogg', 15.0, .5), ('select_008.ogg', 15.25, .35), ('drop_002.ogg', 15.75, .5), ('select_008.ogg', 16.5, .6), ('impactSoft_medium_001.ogg', 17.0, .7),
        ('switch_002.ogg', 18.45, .5), ('switch_002.ogg', 19.45, .5), ('impactBell_heavy_000.ogg', 21.0, .55), ('impactSoft_medium_001.ogg', 21.0, .7), ('drop_001.ogg', 22.5, .5), ('mouseclick1.ogg', 23.42, 1.0)]
cues += [(f'keypress-00{1 + (i * 5) % 6}.wav', 17.55 + i * .144, .3) for i in range(19)]
# Swooshes: (time of the loudest point, length)
air = [(3.1, .7), (9.5, .6), (13.45, 1.0), (16.95, .7), (20.85, .7)]
args, filters, names = ['-i', 'assets/music.mp3'], ['[0:a]atrim=13.02:37.02,asetpts=PTS-STARTPTS,aresample=48000,volume=0.55,afade=t=in:d=0.15,afade=t=out:st=22.4:d=1.6[m]'], ['[m]']
for i, (f, at, vol) in enumerate(cues, 1):
    args += ['-i', f'assets/sfx/{f}']
    filters.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={vol},adelay={int(at * 1000)}:all=1[s{i}]'); names.append(f'[s{i}]')
for i, (peak, length) in enumerate(air):
    filters.append(f'anoisesrc=d={length}:c=pink:r=48000:a=0.5:seed={i + 1},highpass=f=350,lowpass=f=3800,afade=t=in:d={length * .65}:curve=cub,afade=t=out:st={length * .65}:d={length * .35}:curve=cub,aformat=channel_layouts=stereo,volume=0.45,adelay={int((peak - length * .65) * 1000)}:all=1[a{i}]'); names.append(f'[a{i}]')
filters.append(''.join(names) + f'amix=inputs={len(names)}:normalize=0:duration=first,apad,atrim=0:24,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[out]')
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *args, '-filter_complex', ';'.join(filters), '-map', '[out]', '-c:a', 'pcm_s16le', sys.argv[1]], check=True)
