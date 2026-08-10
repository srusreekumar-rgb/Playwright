const ExcelJS=require('exceljs') //exceljs is imported
const console = require('node:console')
async function writeExcelFile(filepath,searchvalue,changevalue,change)  //excelfile write
{
    const workbook=new ExcelJS.Workbook() // excelsheet as workbook object
    await workbook.xlsx.readFile(filepath) //the excelfile path from which data to read
    const worksheet=workbook.getWorksheet("Sheet1") //sheet1 is the name and worksheet obj created
    const output=await readExcelFile(worksheet,searchvalue) 
    const cell=worksheet.getCell(output.row,output.col+change)
    cell.value=changevalue
    await workbook.xlsx.writeFile(filepath) //Saves the changes back to the same file.
}
async function readExcelFile(worksheet,searchvalue)

{
     const output={row:-1,col:-1} //Initializes the output object.If the value isn't found, row and column remain -1.
    worksheet.eachRow((row,rownumber)=>    //Loops through every row.
    {
        row.eachCell((cell,colnumber)=>{   //Loops through every cell in the row.
            //console.log(cell.value)
        if(cell.value===searchvalue)
        {
            output.row=rownumber
            output.col=colnumber
            console.log(rownumber,colnumber)
        }
    }) 
})
    return output  //Returns the location of row and col

}
writeExcelFile("C:/Users/srusr/Downloads/Obsqura Testing.xlsx","Angelica Ramos","New York",2)

