$path = 'metro/src/components/ShopView.tsx'
$lines = Get-Content $path
$out = New-Object System.Collections.Generic.List[string]
$inIceCream = $false
$addedClassic = $false
$addedPremium = $false
$classicInsert = '                        {renderAddToCartButton(createCartItem({ id: shop.id + "-" + item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-classic-scoop", name: item.name + " Scoop", price: 40, image: item.image }), "mt-2") }'
$premiumInsert = '                        {renderAddToCartButton(createCartItem({ id: shop.id + "-" + item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-premium-scoop", name: item.name + " Premium Scoop", price: 50, image: item.image }), "mt-2") }'
foreach ($line in $lines) {
  $out.Add($line)
  if ($line -like '*Section 1: Ice Cream Scoops*') { $inIceCream = $true; continue }
  if ($line -like '*Section 2: Milk Shakes*') { $inIceCream = $false; continue }
  if ($inIceCream -and -not $addedClassic -and $line -like '*R:*40*') {
    $out.Add($classicInsert)
    $addedClassic = $true
  }
  if ($inIceCream -and -not $addedPremium -and $line -like '*R:*50*') {
    $out.Add($premiumInsert)
    $addedPremium = $true
  }
}
Set-Content $path $out
