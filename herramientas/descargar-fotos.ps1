$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$folder = Join-Path $root 'imagenes/fotos'
New-Item -ItemType Directory -Force -Path $folder | Out-Null
$photos = @(
  @{ id='mochi-fresa'; number='10676682'; title='A Mochi With Strawberry'; author='Han Sen'; slug='a-mochi-with-strawberry-10676682' },
  @{ id='purin'; number='31872297'; title='Delicious Caramel Flan with Spoon in Café'; author='Gu Ko'; slug='delicious-caramel-flan-with-spoon-in-cafe-31872297' },
  @{ id='curry-japones'; number='30700759'; title='Delicious Japanese Curry Rice with Pickles'; author='Change C.C'; slug='delicious-japanese-curry-rice-with-pickles-30700759' },
  @{ id='onigiri'; number='30874703'; title='Fresh Onigiri Rice Balls'; author='Airam Dato-on'; slug='fresh-onigiri-rice-balls-on-wooden-board-30874703' },
  @{ id='yakisoba'; number='19264289'; title='Yakisoba'; author='Kawe Rodrigues'; slug='a-bowl-with-the-yakisoba-dish-standing-on-pink-background-19264289' },
  @{ id='dorayaki'; number='31987439'; title='Cutting Dorayaki'; author='Gu Ko'; slug='a-close-up-of-cutting-dorayaki-japanese-sweet-31987439' },
  @{ id='teriyaki'; number='35064955'; title='Teriyaki Chicken'; author='Anya Dunes'; slug='delicious-teriyaki-chicken-with-sesame-and-green-onions-35064955' },
  @{ id='yakimeshi'; number='723198'; title='Fried Rice'; author='Trista Chen'; slug='cooked-rice-on-black-ceramic-plate-723198' },
  @{ id='tamagoyaki'; number='7532859'; title='Tamagoyaki'; author='Max Griss'; slug='a-tamagoyaki-dish-on-a-wooden-tray-7532859' },
  @{ id='sunomono'; number='12077972'; title='Asian Cucumber Salad'; author='Alex Bayev'; slug='asian-cucumber-salad-12077972' }
)
$credits = @()
foreach ($photo in $photos) {
  $url = "https://images.pexels.com/photos/$($photo.number)/pexels-photo-$($photo.number).jpeg?auto=compress&cs=tinysrgb&w=960"
  $destination = Join-Path $folder ($photo.id + '.jpg')
  Invoke-WebRequest -Uri $url -OutFile $destination
  $credits += @{
    id=$photo.id; title=$photo.title; author=$photo.author; license='Licencia Pexels'
    licenseUrl='https://www.pexels.com/license/'; source="https://www.pexels.com/photo/$($photo.slug)/"
    changes='Versión para web.'
  }
}
$json = ConvertTo-Json -InputObject $credits -Depth 5
[System.IO.File]::WriteAllText((Join-Path $folder 'creditos.json'), $json, [System.Text.UTF8Encoding]::new($false))