// Pure functions that sort a finished chat. No browser needed, so they can be tested.
function findCode(messages){
  const out = [];
  for (const m of messages){
    for (const hit of m.text.matchAll(/```([^\n`]*)\n([\s\S]*?)```/g))
      out.push({lang: hit[1].trim() || 'text', text: hit[2].trimEnd()});
  }
  return out;
}
function findLinks(messages){
  const links = new Set();
  for (const m of messages){
    for (const url of m.text.match(/https?:\/\/[^\s<>"'`)\]]+/g) || [])
      links.add(url.replace(/[.,;:!?*]+$/, ''));
  }
  return [...links];
}
// The AI may wrap its JSON in extra words, so take the part between the outer braces.
function parseAI(reply){
  const data = JSON.parse(reply.slice(reply.indexOf('{'), reply.lastIndexOf('}') + 1));
  const strings = a => Array.isArray(a) ? a.filter(x => typeof x === 'string' && x.trim()) : [];
  return {notes: strings(data.notes), tasks: strings(data.tasks)};
}
if (typeof module !== 'undefined') module.exports = {findCode, findLinks, parseAI};
