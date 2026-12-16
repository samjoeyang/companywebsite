const base = '/Users/samjoeyang/workspace/companywebsite/不丁科技广告业务宣传手册';

export default async ({ slidep, fs }) => {
  const deck = await slidep.open(base + '/不丁科技广告业务宣传手册.pptx');
  const names = Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(2, '0') + '.slide');
  for (const name of names) {
    const { pageIndex, slideCount } = await deck.page.append({
      dslFile: base + '/slides/' + name,
    });
    const receipt = JSON.stringify({ source: name, pageIndex, slideCount });
    fs.appendFileSync(base + '/write-progress.jsonl', receipt + '\n');
    console.log(receipt);
  }
  return { written: names.length };
};
