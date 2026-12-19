#!/bin/bash
# par.sh nombre... : renderiza escenas en paralelo (3 a la vez)
cd /tmp/claude-0/s/727723271211/scratchpad/mgv; export NODE_PATH=$(npm root -g)
printf "%s\n" "$@" | xargs -P 3 -I{} bash -c 'rm -rf ../seq/{}; timeout 3000 node scripts/render.mjs pngs pacific-{} 30 ../seq/{} 2 2>&1 | grep "✓\|rror" | sed "s/^/{} /"'
echo FIN
