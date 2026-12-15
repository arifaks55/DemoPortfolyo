import AsyncStorage from '@react-native-async-storage/async-storage'
import { StatusBar } from 'expo-status-bar'
import { useEffect, useMemo, useState } from 'react'
import {
  FlatList, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View,
} from 'react-native'

type Habit = { id: string; title: string; emoji: string; done: string[] } // done = ISO dates

const KEY = 'streaks.habits.v1'
const EMOJIS = ['💧', '🏃', '📚', '🧘', '🥗', '😴']
const today = () => new Date().toISOString().slice(0, 10)
const daysBack = (n: number) => new Date(Date.now() - n * 86400000).toISOString().slice(0, 10)

const seed: Habit[] = [
  { id: '1', title: 'Drink 2L water', emoji: '💧', done: [daysBack(1), daysBack(2), daysBack(3), daysBack(5)] },
  { id: '2', title: 'Run 5 km', emoji: '🏃', done: [daysBack(1), daysBack(3)] },
  { id: '3', title: 'Read 20 pages', emoji: '📚', done: [daysBack(0), daysBack(1), daysBack(2)] },
]

function streak(done: string[]) {
  let n = 0
  // today not being done yet should not break an existing streak
  let i = done.includes(today()) ? 0 : 1
  while (done.includes(daysBack(i))) { n++; i++ }
  return n
}

export default function App() {
  const [habits, setHabits] = useState<Habit[]>(seed)
  const [loaded, setLoaded] = useState(false)
  const [title, setTitle] = useState('')
  const [emoji, setEmoji] = useState(EMOJIS[0])

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((v) => {
      if (v) setHabits(JSON.parse(v))
      setLoaded(true)
    })
  }, [])
  useEffect(() => { if (loaded) AsyncStorage.setItem(KEY, JSON.stringify(habits)) }, [habits, loaded])

  const doneToday = habits.filter((h) => h.done.includes(today())).length
  const pct = habits.length ? Math.round((doneToday / habits.length) * 100) : 0
  const best = useMemo(() => Math.max(0, ...habits.map((h) => streak(h.done))), [habits])

  const toggle = (id: string) =>
    setHabits((hs) => hs.map((h) => h.id !== id ? h : {
      ...h, done: h.done.includes(today()) ? h.done.filter((d) => d !== today()) : [...h.done, today()],
    }))
  const remove = (id: string) => setHabits((hs) => hs.filter((h) => h.id !== id))
  const add = () => {
    if (!title.trim()) return
    setHabits((hs) => [...hs, { id: String(Date.now()), title: title.trim(), emoji, done: [] }])
    setTitle('')
  }

  return (
    <SafeAreaView style={s.root}>
      <StatusBar style="light" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <FlatList
          data={habits}
          keyExtractor={(h) => h.id}
          contentContainerStyle={{ padding: 20, gap: 12 }}
          ListHeaderComponent={
            <View style={{ marginBottom: 8 }}>
              <Text style={s.hello}>Today</Text>
              <View style={s.hero}>
                <View style={{ flex: 1 }}>
                  <Text style={s.heroBig}>{pct}%</Text>
                  <Text style={s.heroSub}>{doneToday} of {habits.length} habits done</Text>
                  <Text style={s.heroSub}>🔥 Best streak: {best} days</Text>
                </View>
                <View style={s.barBg}><View style={[s.barFill, { height: `${pct}%` }]} /></View>
              </View>
            </View>
          }
          renderItem={({ item }) => {
            const done = item.done.includes(today())
            return (
              <Pressable onPress={() => toggle(item.id)} onLongPress={() => remove(item.id)} style={[s.card, done && s.cardDone]}>
                <Text style={s.emoji}>{item.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[s.title, done && { textDecorationLine: 'line-through', opacity: 0.6 }]}>{item.title}</Text>
                  <View style={s.week}>
                    {[6, 5, 4, 3, 2, 1, 0].map((n) => (
                      <View key={n} style={[s.dot, item.done.includes(daysBack(n)) && s.dotOn]} />
                    ))}
                    <Text style={s.streak}>🔥 {streak(item.done)}</Text>
                  </View>
                </View>
                <View style={[s.check, done && s.checkOn]}><Text style={{ color: '#fff' }}>{done ? '✓' : ''}</Text></View>
              </Pressable>
            )
          }}
          ListFooterComponent={
            <View style={s.addBox}>
              <Text style={s.addTitle}>New habit</Text>
              <View style={{ flexDirection: 'row', gap: 8, marginBottom: 10 }}>
                {EMOJIS.map((e) => (
                  <Pressable key={e} onPress={() => setEmoji(e)} style={[s.emojiBtn, emoji === e && s.emojiOn]}>
                    <Text style={{ fontSize: 20 }}>{e}</Text>
                  </Pressable>
                ))}
              </View>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TextInput value={title} onChangeText={setTitle} placeholder="e.g. Meditate 10 min" placeholderTextColor="#6b7280" style={s.input} onSubmitEditing={add} />
                <Pressable onPress={add} style={s.addBtn}><Text style={s.addBtnText}>Add</Text></Pressable>
              </View>
              <Text style={s.hint}>Tip: long-press a habit to delete it</Text>
            </View>
          }
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0f172a' },
  hello: { color: '#fff', fontSize: 30, fontWeight: '800', marginBottom: 14, marginTop: 8 },
  hero: { flexDirection: 'row', backgroundColor: '#6366f1', borderRadius: 22, padding: 20 },
  heroBig: { color: '#fff', fontSize: 48, fontWeight: '800' },
  heroSub: { color: '#e0e7ff', marginTop: 2 },
  barBg: { width: 14, height: 90, backgroundColor: '#ffffff33', borderRadius: 8, justifyContent: 'flex-end', overflow: 'hidden' },
  barFill: { backgroundColor: '#fff', borderRadius: 8 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#1e293b', padding: 16, borderRadius: 18 },
  cardDone: { backgroundColor: '#14352f' },
  emoji: { fontSize: 28 },
  title: { color: '#fff', fontSize: 16, fontWeight: '600' },
  week: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 8 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#334155' },
  dotOn: { backgroundColor: '#34d399' },
  streak: { color: '#fbbf24', marginLeft: 8, fontSize: 12 },
  check: { width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: '#475569', alignItems: 'center', justifyContent: 'center' },
  checkOn: { backgroundColor: '#10b981', borderColor: '#10b981' },
  addBox: { backgroundColor: '#1e293b', borderRadius: 18, padding: 16, marginTop: 8 },
  addTitle: { color: '#fff', fontWeight: '700', marginBottom: 10 },
  emojiBtn: { padding: 6, borderRadius: 10, borderWidth: 1, borderColor: 'transparent' },
  emojiOn: { borderColor: '#6366f1', backgroundColor: '#6366f133' },
  input: { flex: 1, backgroundColor: '#0f172a', color: '#fff', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10 },
  addBtn: { backgroundColor: '#6366f1', borderRadius: 12, paddingHorizontal: 18, justifyContent: 'center' },
  addBtnText: { color: '#fff', fontWeight: '700' },
  hint: { color: '#64748b', fontSize: 12, marginTop: 10 },
})
