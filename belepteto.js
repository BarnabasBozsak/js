import input from "./input.js"
import fs from "fs"
const content = fs.readFileSync("bedat.txt","utf-8")
let sorok = content.trim().split("\n")
let adatok = []
for(const sor of sorok)
{
    let row = sor.trim().split(" ")
    adatok.push(row.map((e) => e))
}
console.log("2. feladat")
console.log(`Az első tanuló ${adatok[0][1]} kor lépett be az iskola épületébe.`)
console.log(`Az utolsó tanuló ${adatok[adatok.length - 1][1]} kor hagyta el az iskola épületét.`)
const path = "kesok.txt"
fs.writeFileSync(path,'',"utf-8")
function toMinutes(time)
{
    const [h,m] = time.split(":").map(Number)
    return h * 60 + m
}
for(const sor of adatok)
{
    const t = toMinutes(sor[1])
    if(t > toMinutes("7:50") && t < toMinutes("8:15"))
    {
        fs.appendFileSync(path,sor[0] + " " + sor[1] + " " + sor[2] + "\n","utf-8")
    }
}
let menza = []
for(const sor of adatok)
{
    if(menza.includes(sor[0]))
    {
        continue;
    }
    else if(Number(sor[2]) === 3){
        menza.push(sor[0])
    }
}
console.log("4. feladat")
console.log(`Aznap ${menza.length} tanuló ebédelt.`)
let kolcsonzes = []
for(const sor of adatok)
{
    if(kolcsonzes.includes(sor[0]))
    {
        continue;
    }
    else if(Number(sor[2]) === 4){
        kolcsonzes.push(sor[0])
    }
}
console.log("5. feladat")
console.log(`Aznap ${kolcsonzes.length} tanuló kölcsönzött a könyvtárból.`)
console.log(menza.length > kolcsonzes.length ? "Nem voltak többen, mint a menzán.":"Többen voltak, mint a menzán.")
console.log("6. feladat")
let erintett = []

