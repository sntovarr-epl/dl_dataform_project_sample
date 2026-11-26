function format_date(column) {
  return `CAST(${column} AS DATE)`;
}

module.exports = {
  format_date
};