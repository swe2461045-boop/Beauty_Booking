# Maison Beauty — Цаг захиалгын систем

React + Vite ашиглан бүтээсэн гоо сайхны салон цаг захиалгын систем.

## Локал орчинд ажиллуулах

```bash
npm install
npm run dev
```

## GitHub Pages-д нийтлэх (БАГШИЙН ШААРДЛАГА)

Энэ төсөл GitHub Pages-ийн **Deploy from a branch** тохиргоог ашиглана.

- Branch: `main`
- Folder: `/docs`
- Repository: `swe2461045-boop/beauty-booking`
- Нийтлэх URL: `https://swe2461045-boop.github.io/beauty-booking/`

### Нийтлэхийн өмнөх алхам

1. Repository-ийн үндсэн хавтас (`package.json` байгаа хавтас)-д Terminal нээнэ.
2. `npm.cmd install` ажиллуулна.
3. `npm.cmd run build` ажиллуулна.
4. Build амжилттай дууссаны дараа `docs/` хавтас дотор `index.html`, `assets/`, `404.html`, `.nojekyll` үүссэн эсэхийг шалгана.
5. Эдгээр файлыг GitHub-д commit/push хийнэ.

```bash
git add .
git commit -m "Build site for GitHub Pages docs"
git push origin main
```

### GitHub Settings

Repository → Settings → Pages → Build and deployment:

- Source: **Deploy from a branch**
- Branch: **main**
- Folder: **/docs**
- Save

`vite.config.js` доторх `base: '/beauty-booking/'` нь repository нэртэй таарч байх ёстой. Build хийхэд `docs/`-ийн хуучин агуулгыг Vite цэвэрлээд шинэ нийтлэх файлуудаар сольдог.

## Анхаарах зүйл

Энэ нь сургалтын/demo хувилбар. Захиалгууд тухайн браузерын `localStorage`-д хадгалагдана. Бодит хэрэглээнд backend, database, authentication болон сервер талын эрхийн хамгаалалт шаардлагатай.

## Нэмэлт боломжууд

- Dark mode / Light mode сонголт.
- Захиалгын мэдээлэл, үйлчилгээ болон төлбөрийн тооцоолол.
- Хэрэглэгчийн захиалгын хэсэг.

## Нүүр хуудасны навигац ба ажилтны удирдлага
- Нүүр хуудсанд зүүн талын тогтмол навигацийн sidebar нэмэгдсэн. Үйлчилгээ, мэргэжилтэн, бидний тухай хэсэг рүү шууд шилжинэ.
- Админ эрхээр `/admin` хэсгийн **Ажилтнууд** цэснээс ажилтны нэр, имэйл, утас, нууц үг, мэргэжил, ажлын туршлага, танилцуулгыг харах, засах, шинэ ажилтан бүртгэх боломжтой.
- Админ ажилтны эрхийг идэвхгүй/идэвхтэй болгож болно. Идэвхгүй ажилтан нэвтрэх боломжгүй.
- Демо хувилбарын хэрэглэгч болон ажилтны мэдээлэл тухайн төхөөрөмжийн LocalStorage-д хадгалагдана. Энэ нь серверт синк хийхгүй бөгөөд бодит нэвтрэлтэд сервер талын нууц үгийн hash, өгөгдлийн сан, API эрхийн шалгалт шаардлагатай.
