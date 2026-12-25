$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$folder = Join-Path $root 'imagenes/fotos'
New-Item -ItemType Directory -Force -Path $folder | Out-Null
$photos = @(
  @{ id='onigiri'; title='Onigiri 001.jpg'; author='Ocdp'; license='CC0'; licenseUrl='https://creativecommons.org/publicdomain/zero/1.0/' },
  @{ id='yakisoba'; title='Yakisoba-Japanese-food.jpg'; author='Boonlert Aroonpiboon'; license='CC0'; licenseUrl='https://creativecommons.org/publicdomain/zero/1.0/' },
  @{ id='dorayaki'; title='Dorayaki 004.jpg'; author='Ocdp'; license='CC0'; licenseUrl='https://creativecommons.org/publicdomain/zero/1.0/' },
  @{ id='teriyaki'; title='Chicken teriyaki bento box - Massachusetts.jpg'; author='Daderot'; license='CC0'; licenseUrl='https://creativecommons.org/publicdomain/zero/1.0/' },
  @{ id='yakimeshi'; title='Fried rice of Hidakaya.jpg'; author='毒島みるく'; license='CC0'; licenseUrl='https://creativecommons.org/publicdomain/zero/1.0/' },
  @{ id='tamagoyaki'; title='Tamagoyaki (2768019884).jpg'; author='I Love Egg'; license='CC BY 2.0'; licenseUrl='https://creativecommons.org/licenses/by/2.0/' },
  @{ id='sunomono'; title='Seaweed Cucumber Sunomono (4573838722).jpg'; author='Vegan Feast Catering'; license='CC BY 2.0'; licenseUrl='https://creativecommons.org/licenses/by/2.0/' }
)
$headers = @{ 'User-Agent'='SarandRecipeProject/1.0 (recipe photo attribution project)' }
$credits = @()
foreach ($photo in $photos) {
  if ($photo.id -in @('tamagoyaki','sunomono') -and (Test-Path (Join-Path $folder ($photo.id + '.jpg')))) {
    $source = 'https://commons.wikimedia.org/wiki/File:' + $photo.title.Replace(' ','_')
    $credits += @{ id=$photo.id; title=$photo.title; author=$photo.author; license=$photo.license; licenseUrl=$photo.licenseUrl; source=$source; changes='Versión para web.' }
    continue
  }
  $title = [uri]::EscapeDataString('File:' + $photo.title)
  $api = "https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url%7Csize&iiurlwidth=960&titles=$title"
  $result = Invoke-RestMethod -Uri $api -Headers $headers
  $page = $result.query.pages.PSObject.Properties.Value | Select-Object -First 1
  if (!$page.imageinfo) { throw "No se encontró $($photo.title)" }
  $info = $page.imageinfo[0]
  $url = if ($info.thumburl) { $info.thumburl } else { $info.url }
  $destination = Join-Path $folder ($photo.id + '.jpg')
  Invoke-WebRequest -Uri $url -Headers $headers -OutFile $destination
  $credits += @{
    id=$photo.id; title=$photo.title; author=$photo.author; license=$photo.license;
    licenseUrl=$photo.licenseUrl; source=$info.descriptionurl; changes='Versión para web desde Wikimedia Commons.'
  }
  Write-Output ("Descargada " + $photo.id + " (" + (Get-Item $destination).Length + " bytes)")
}
$json = ConvertTo-Json -InputObject $credits -Depth 5
[System.IO.File]::WriteAllText((Join-Path $root 'imagenes/fotos/creditos.json'), $json, [System.Text.UTF8Encoding]::new($false))
