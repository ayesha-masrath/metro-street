const fs = require('fs');
const path = 'metro/src/components/ShopView.tsx';
let text = fs.readFileSync(path, 'utf8');
text = text.replace(`                      <div className="flex-grow flex items-center justify-between min-w-0">
                        <span className="font-headline font-bold text-[#1b1c1c] text-sm group-hover:text-[#a04100] transition-colors truncate">{item.name}</span>
                        <div className="flex gap-2 flex-shrink-0 text-xs font-bold text-[#8e7164]">
                          <span className="bg-neutral-50 px-1.5 py-0.5 rounded">R: ₹40</span>
                          <span className="bg-orange-50/50 text-[#ff6b00] px-1.5 py-0.5 rounded">L: ₹80</span>
                        </div>
                      </div>`, `                      <div className="flex-grow min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-headline font-bold text-[#1b1c1c] text-sm group-hover:text-[#a04100] transition-colors truncate">{item.name}</span>
                          <div className="flex gap-2 flex-shrink-0 text-xs font-bold text-[#8e7164]">
                            <span className="bg-neutral-50 px-1.5 py-0.5 rounded">R: ₹40</span>
                            <span className="bg-orange-50/50 text-[#ff6b00] px-1.5 py-0.5 rounded">L: ₹80</span>
                          </div>
                        </div>
                        {renderAddToCartButton(createCartItem({ id: \`${shop.id}-\${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-classic-scoop\`, name: \`${item.name} Scoop\`, price: 40, image: item.image }), "mt-2") }
                      </div>`);
text = text.replace(`                      <div className="flex-grow flex items-center justify-between min-w-0">
                        <span className="font-headline font-bold text-[#1b1c1c] text-sm group-hover:text-[#a04100] transition-colors truncate">{item.name}</span>
                        <div className="flex gap-2 flex-shrink-0 text-xs font-bold text-[#8e7164]">
                          <span className="bg-neutral-50 px-1.5 py-0.5 rounded">R: ₹50</span>
                          <span className="bg-orange-50/50 text-[#ff6b00] px-1.5 py-0.5 rounded">L: ₹100</span>
                        </div>
                      </div>`, `                      <div className="flex-grow min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-headline font-bold text-[#1b1c1c] text-sm group-hover:text-[#a04100] transition-colors truncate">{item.name}</span>
                          <div className="flex gap-2 flex-shrink-0 text-xs font-bold text-[#8e7164]">
                            <span className="bg-neutral-50 px-1.5 py-0.5 rounded">R: ₹50</span>
                            <span className="bg-orange-50/50 text-[#ff6b00] px-1.5 py-0.5 rounded">L: ₹100</span>
                          </div>
                        </div>
                        {renderAddToCartButton(createCartItem({ id: \`${shop.id}-\${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-premium-scoop\`, name: \`${item.name} Premium Scoop\`, price: 50, image: item.image }), "mt-2") }
                      </div>`);
text = text.replace(`                      <div className="flex-grow">
                        <h4 className="font-headline font-bold text-[#1b1c1c] text-sm leading-tight">Irani Chai (Full)</h4>
                        <p className="text-xs text-[#5a4136]/70 mt-0.5 font-medium">Classic Hyderabadi brew</p>
                      </div>
                      <div className="text-[#a04100] font-headline font-extrabold text-base">₹20</div>`, `                      <div className="flex-grow">
                        <h4 className="font-headline font-bold text-[#1b1c1c] text-sm leading-tight">Irani Chai (Full)</h4>
                        <p className="text-xs text-[#5a4136]/70 mt-0.5 font-medium">Classic Hyderabadi brew</p>
                        {renderAddToCartButton(createCartItem({ id: \`${shop.id}-irani-chai-full\`, name: \"Irani Chai (Full)\", price: 20, image: chaiImg }), \"mt-2\") }
                      </div>
                      <div className="text-[#a04100] font-headline font-extrabold text-base">₹20</div>`);
text = text.replace(`                      <div className="flex-grow">
                        <h4 className="font-headline font-bold text-[#1b1c1c] text-sm leading-tight">Irani Chai (Single)</h4>
                        <p className="text-xs text-[#5a4136]/70 mt-0.5 font-medium">Half portion</p>
                      </div>
                      <div className="text-[#a04100] font-headline font-extrabold text-base">₹15</div>`, `                      <div className="flex-grow">
                        <h4 className="font-headline font-bold text-[#1b1c1c] text-sm leading-tight">Irani Chai (Single)</h4>
                        <p className="text-xs text-[#5a4136]/70 mt-0.5 font-medium">Half portion</p>
                        {renderAddToCartButton(createCartItem({ id: \`${shop.id}-irani-chai-single\`, name: \"Irani Chai (Single)\", price: 15, image: chaiImg }), \"mt-2\") }
                      </div>
                      <div className="text-[#a04100] font-headline font-extrabold text-base">₹15</div>`);
fs.writeFileSync(path, text);