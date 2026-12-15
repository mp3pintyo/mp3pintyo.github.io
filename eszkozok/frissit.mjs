// Újra letölti a videók bélyegképét, hosszát és láthatóságát, majd lefotózza a főoldalt a megosztási képhez.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { GY, belyegkep, fenykep, ir, olvas, videoAdat } from './kozos.mjs';
import { kiszolgal } from './szerver.mjs';

const adat = olvas();
for (const { cim, video } of adat.oldalak) {
  if (!video) continue;
  await belyegkep(video.id);
  const i = videoAdat(video.id);
  if (i?.hossz) video.hossz = i.hossz;
  const elotte = !!video.tagoknak;
  if (i?.lathato === 'public') delete video.tagoknak; else if (i?.lathato === 'subscriber_only') video.tagoknak = true;
  console.log(`${cim}: ${i ? (elotte && !video.tagoknak ? 'már nyilvános' : video.tagoknak ? 'csak tagoknak' : 'rendben') : 'csak a kép frissült (a yt-dlp nem adott adatot)'}`);
}
ir(adat);
execFileSync(process.execPath, ['build.mjs'], { cwd: GY, stdio: 'inherit' });
const sz = await kiszolgal(join(GY, 'dist'));
try { await fenykep(`http://127.0.0.1:${sz.port}/`, 'megosztas.jpg', 1500); } finally { sz.leall(); }
execFileSync(process.execPath, ['build.mjs'], { cwd: GY, stdio: 'ignore' });
