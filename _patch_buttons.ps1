$path = 'metro/src/components/ShopView.tsx'
$text = Get-Content -Raw $path
$lt = [char]60
$gt = [char]62
$rs = [char]8377

$classicNeedle = '                          ' + $lt + 'span className="bg-orange-50/50 text-[#ff6b00] px-1.5 py-0.5 rounded"' + $gt + 'L: ' + $rs + '80' + $lt + '/span' + $gt
$classicInsert = $classicNeedle + "`n                        {renderAddToCartButton(createCartItem({ id: shop.id + `"-`" + item.name.toLowerCase().replace(/[^a-z0-9]+/g, `"-`") + `"-classic-scoop`", name: item.name + `" Scoop`", price: 40, image: item.image }), `"mt-2`") }"
$text = $text.Replace($classicNeedle, $classicInsert)

$premiumNeedle = '                          ' + $lt + 'span className="bg-orange-50/50 text-[#ff6b00] px-1.5 py-0.5 rounded"' + $gt + 'L: ' + $rs + '100' + $lt + '/span' + $gt
$premiumInsert = $premiumNeedle + "`n                        {renderAddToCartButton(createCartItem({ id: shop.id + `"-`" + item.name.toLowerCase().replace(/[^a-z0-9]+/g, `"-`") + `"-premium-scoop`", name: item.name + `" Premium Scoop`", price: 50, image: item.image }), `"mt-2`") }"
$text = $text.Replace($premiumNeedle, $premiumInsert)

$cafeFullNeedle = '                  ' + $lt + 'p className="text-xs text-[#5a4136]/70 mt-0.5 font-medium"' + $gt + 'Classic Hyderabadi brew' + $lt + '/p' + $gt
$cafeFullInsert = $cafeFullNeedle + "`n                        {renderAddToCartButton(createCartItem({ id: shop.id + `"-irani-chai-full`", name: `"Irani Chai (Full)`", price: 20, image: chaiImg }), `"mt-2`") }"
$text = $text.Replace($cafeFullNeedle, $cafeFullInsert)

$cafeSingleNeedle = '                  ' + $lt + 'p className="text-xs text-[#5a4136]/70 mt-0.5 font-medium"' + $gt + 'Half portion' + $lt + '/p' + $gt
$cafeSingleInsert = $cafeSingleNeedle + "`n                        {renderAddToCartButton(createCartItem({ id: shop.id + `"-irani-chai-single`", name: `"Irani Chai (Single)`", price: 15, image: chaiImg }), `"mt-2`") }"
$text = $text.Replace($cafeSingleNeedle, $cafeSingleInsert)

Set-Content $path $text
