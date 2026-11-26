config {
    type:"table",
    name:"TABLE_NAME",
    description:"brief description",
    tags: ["tag1", "tag2"],
    columns: {
        COLUMN1 : "Column1 description", 
        COLUMN2 : "Column2 description"
    }
}
-- Query script
SELECT COLUMN1,COLUMN2
  FROM ${ref("SOURCE_TABLE")}
  WHERE CONDITION = TRUE