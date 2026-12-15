import { StatusBar } from 'expo-status-bar'
import { useMemo, useState } from 'react'
import { FlatList, Image, type ImageSourcePropType, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'

const IMG = {
  shirt: require('./assets/products/linen-shirt.jpg'),
  tee: require('./assets/products/classic-tee.jpg'),
  sneakers: require('./assets/products/sneakers.jpg'),
  boots: require('./assets/products/trail-boots.jpg'),
  backpack: require('./assets/products/backpack.jpg'),
  tote: require('./assets/products/tote.jpg'),
  sunglasses: require('./assets/products/sunglasses.jpg'),
  watch: require('./assets/products/watch.jpg'),
}

type Product = { id: number; name: string; price: number; category: string; image: ImageSourcePropType; desc: string }

const PRODUCTS: Product[] = [
  { id: 1, name: 'Linen Shirt', price: 59, category: 'Clothing', image: IMG.shirt, desc: 'Breathable pure linen, relaxed fit. Perfect for warm days.' },
  { id: 2, name: 'Retro Sneakers', price: 79, category: 'Shoes', image: IMG.sneakers, desc: 'Everyday sneakers with a cushioned insole and recycled materials.' },
  { id: 3, name: 'Everyday Backpack', price: 89, category: 'Bags', image: IMG.backpack, desc: 'Water-resistant 20L backpack with a padded laptop sleeve.' },
  { id: 4, name: 'Classic Tee', price: 24, category: 'Clothing', image: IMG.tee, desc: 'Soft organic cotton tee in a regular fit.' },
  { id: 5, name: 'Round Sunglasses', price: 45, category: 'Accessories', image: IMG.sunglasses, desc: 'Metal frame with polarized lenses and UV400 protection.' },
  { id: 6, name: 'Smart Watch', price: 199, category: 'Accessories', image: IMG.watch, desc: '7-day battery, heart-rate and sleep tracking.' },
  { id: 7, name: 'Trail Boots', price: 149, category: 'Shoes', image: IMG.boots, desc: 'Leather boots with a grippy rubber sole.' },
  { id: 8, name: 'Canvas Tote', price: 29, category: 'Bags', image: IMG.tote, desc: 'Sturdy kraft-style tote with reinforced handles.' },
]
const CATS = ['All', 'Clothing', 'Shoes', 'Bags', 'Accessories']
const usd = (n: number) => `$${n.toFixed(2)}`

type Screen = { name: 'home' } | { name: 'detail'; id: number } | { name: 'cart' } | { name: 'done' }

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [cart, setCart] = useState<Record<number, number>>({})
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')

  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  const lines = PRODUCTS.filter((p) => cart[p.id]).map((p) => ({ p, qty: cart[p.id] }))
  const subtotal = lines.reduce((a, l) => a + l.p.price * l.qty, 0)
  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 6.9
  const total = subtotal + shipping

  const add = (id: number) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }))
  const dec = (id: number) =>
    setCart((c) => {
      const n = { ...c }
      if ((n[id] ?? 0) <= 1) delete n[id]
      else n[id]--
      return n
    })

  const shown = useMemo(
    () => PRODUCTS.filter((p) => (cat === 'All' || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase())),
    [cat, q],
  )

  return (
    <SafeAreaView style={s.root}>
      <StatusBar style="dark" />
      {screen.name === 'home' && (
        <>
          <View style={s.header}>
            <Text style={s.logo}>Atelier</Text>
            <Pressable onPress={() => setScreen({ name: 'cart' })} style={s.cartBtn}>
              <Text style={{ fontSize: 20 }}>🛍️</Text>
              {count > 0 && <View style={s.badge}><Text style={s.badgeText}>{count}</Text></View>}
            </Pressable>
          </View>
          <TextInput value={q} onChangeText={setQ} placeholder="Search products" placeholderTextColor="#9ca3af" style={s.search} />
          <View style={{ height: 46 }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
              {CATS.map((c) => (
                <Pressable key={c} onPress={() => setCat(c)} style={[s.chip, cat === c && s.chipOn]}>
                  <Text style={[s.chipText, cat === c && { color: '#fff' }]}>{c}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
          <FlatList
            data={shown}
            numColumns={2}
            keyExtractor={(p) => String(p.id)}
            contentContainerStyle={{ padding: 14 }}
            ListEmptyComponent={<Text style={s.empty}>No products found.</Text>}
            renderItem={({ item }) => (
              <Pressable style={s.tile} onPress={() => setScreen({ name: 'detail', id: item.id })}>
                <Image source={item.image} style={s.img} />
                <Text style={s.name}>{item.name}</Text>
                <View style={s.row}>
                  <Text style={s.price}>{usd(item.price)}</Text>
                  <Pressable onPress={() => add(item.id)} style={s.plus}><Text style={{ color: '#fff', fontSize: 18 }}>+</Text></Pressable>
                </View>
              </Pressable>
            )}
          />
        </>
      )}

      {screen.name === 'detail' && (() => {
        const p = PRODUCTS.find((x) => x.id === screen.id)!
        return (
          <View style={{ flex: 1 }}>
            <Pressable onPress={() => setScreen({ name: 'home' })} style={{ padding: 20 }}><Text style={s.back}>‹ Back</Text></Pressable>
            <View style={s.heroWrap}><Image source={p.image} style={s.hero} /></View>
            <View style={{ padding: 24, flex: 1 }}>
              <Text style={s.cat}>{p.category.toUpperCase()}</Text>
              <Text style={s.dName}>{p.name}</Text>
              <Text style={s.dPrice}>{usd(p.price)}</Text>
              <Text style={s.desc}>{p.desc}</Text>
              <View style={{ flex: 1 }} />
              <Pressable onPress={() => { add(p.id); setScreen({ name: 'cart' }) }} style={s.cta}><Text style={s.ctaText}>Add to cart</Text></Pressable>
            </View>
          </View>
        )
      })()}

      {screen.name === 'cart' && (
        <View style={{ flex: 1 }}>
          <Pressable onPress={() => setScreen({ name: 'home' })} style={{ padding: 20 }}><Text style={s.back}>‹ Continue shopping</Text></Pressable>
          <Text style={[s.dName, { paddingHorizontal: 24 }]}>Your cart</Text>
          <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
            {lines.length === 0 && <Text style={s.empty}>Your cart is empty.</Text>}
            {lines.map(({ p, qty }) => (
              <View key={p.id} style={s.line}>
                <Image source={p.image} style={s.thumb} />
                <View style={{ flex: 1 }}>
                  <Text style={s.name}>{p.name}</Text>
                  <Text style={s.price}>{usd(p.price * qty)}</Text>
                </View>
                <View style={s.qty}>
                  <Pressable onPress={() => dec(p.id)}><Text style={s.qtyBtn}>−</Text></Pressable>
                  <Text style={{ fontWeight: '700' }}>{qty}</Text>
                  <Pressable onPress={() => add(p.id)}><Text style={s.qtyBtn}>+</Text></Pressable>
                </View>
              </View>
            ))}
          </ScrollView>
          {lines.length > 0 && (
            <View style={s.summary}>
              <Sum label="Subtotal" value={usd(subtotal)} />
              <Sum label="Shipping" value={shipping === 0 ? 'Free' : usd(shipping)} />
              <Sum label="Total" value={usd(total)} bold />
              <Text style={s.hint}>Free shipping over $100</Text>
              <Pressable onPress={() => { setCart({}); setScreen({ name: 'done' }) }} style={s.cta}><Text style={s.ctaText}>Checkout · {usd(total)}</Text></Pressable>
            </View>
          )}
        </View>
      )}

      {screen.name === 'done' && (
        <View style={s.center}>
          <Text style={{ fontSize: 72 }}>🎉</Text>
          <Text style={s.dName}>Order placed!</Text>
          <Text style={s.desc}>Demo checkout — no real payment taken.</Text>
          <Pressable onPress={() => setScreen({ name: 'home' })} style={[s.cta, { marginTop: 24, alignSelf: 'stretch' }]}><Text style={s.ctaText}>Back to shop</Text></Pressable>
        </View>
      )}
    </SafeAreaView>
  )
}

function Sum({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <View style={[s.row, { marginBottom: 6 }]}>
      <Text style={[s.desc, bold && { color: '#111', fontWeight: '800' }]}>{label}</Text>
      <Text style={[s.name, bold && { fontSize: 18 }]}>{value}</Text>
    </View>
  )
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fafaf9' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingBottom: 8 },
  logo: { fontSize: 28, fontWeight: '800', color: '#111827' },
  cartBtn: { backgroundColor: '#fff', padding: 10, borderRadius: 14, borderWidth: 1, borderColor: '#e5e7eb' },
  badge: { position: 'absolute', top: -4, right: -4, backgroundColor: '#ef4444', borderRadius: 10, minWidth: 20, height: 20, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  search: { backgroundColor: '#fff', marginHorizontal: 20, marginVertical: 10, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: '#e5e7eb' },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e5e7eb', height: 38 },
  chipOn: { backgroundColor: '#111827', borderColor: '#111827' },
  chipText: { color: '#374151', fontWeight: '600' },
  tile: { flex: 1, margin: 6, backgroundColor: '#fff', borderRadius: 18, padding: 10 },
  img: { width: '100%', height: 130, borderRadius: 14, marginBottom: 8, backgroundColor: '#f3f4f6' },
  name: { fontWeight: '600', color: '#111827' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  price: { color: '#4f46e5', fontWeight: '800' },
  plus: { backgroundColor: '#111827', width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  empty: { textAlign: 'center', color: '#9ca3af', marginTop: 40 },
  back: { fontSize: 16, fontWeight: '600', color: '#4f46e5' },
  heroWrap: { paddingHorizontal: 20 },
  hero: { width: '100%', height: 260, borderRadius: 28, backgroundColor: '#f3f4f6' },
  cat: { color: '#9ca3af', fontWeight: '700', letterSpacing: 1, fontSize: 12 },
  dName: { fontSize: 28, fontWeight: '800', color: '#111827', marginTop: 4 },
  dPrice: { fontSize: 22, fontWeight: '800', color: '#4f46e5', marginVertical: 8 },
  desc: { color: '#6b7280', fontSize: 15, lineHeight: 22 },
  cta: { backgroundColor: '#111827', padding: 16, borderRadius: 16, alignItems: 'center' },
  ctaText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', padding: 12, borderRadius: 16 },
  thumb: { width: 60, height: 60, borderRadius: 14, backgroundColor: '#f3f4f6' },
  qty: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#f3f4f6', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  qtyBtn: { fontSize: 20, fontWeight: '700', color: '#111827' },
  summary: { backgroundColor: '#fff', padding: 20, borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  hint: { color: '#9ca3af', fontSize: 12, marginBottom: 12 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
})
