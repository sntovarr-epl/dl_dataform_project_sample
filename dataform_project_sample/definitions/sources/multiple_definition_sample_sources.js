/*
  Esta definición simplifica la referencia a tablas que pertenecen al mismo proyecto y dataset/esquema
  aplica cuando son mas de 3 fuentes. 
*/

const sources = [
  { name: "TABLE_SOURCE_1", desc: "brief description" },
  { name: "TABLE_SOURCE_2",    desc: "brief description" },
  { name: "TABLE_SOURCE_3",   desc: "brief description" }
];

sources.forEach((src) => {
  declare({
    database: "gcp_project",
    schema: "bigquery_dataset",
    name: src.name,
    description: src.desc
  });
});