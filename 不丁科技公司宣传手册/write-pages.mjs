const base = '/Users/samjoeyang/workspace/companywebsite/不丁科技公司宣传手册';

export default async ({ slidep, fs }) => {
  const deck = await slidep.open(base + '/不丁科技公司宣传手册.pptx');
  const names = ['18.slide', '19.slide', '20.slide'];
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
