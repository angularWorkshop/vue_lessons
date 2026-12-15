const reports = {
  q4: { title: 'Q4 report', items: ['Revenue up 12%', 'Two new regions', 'Churn down to 3%'] },
};

export function fetchReport(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (reports[id]) {
        resolve(reports[id]);
      } else {
        reject(new Error(`Report ${id} not found`));
      }
    }, 800);
  });
}
