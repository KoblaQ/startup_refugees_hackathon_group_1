import * as React from 'react'
import {
  Box,
  Paper,
  IconButton,
  Typography,
  Button,
  Stack,
  Divider,
  Fab,
  TextField,
  CircularProgress,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material'
import { askAI } from '../api/chat.js'
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline'
import CloseIcon from '@mui/icons-material/Close'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'

/* =========================
   Translations dictionary
   ========================= */
const translations = {
  English: {
    ui: {
      languageLabel: 'Language',
      auto: 'Auto',
      english: 'English',
      finnish: 'Finnish',
      swedish: 'Swedish',
      arabic: 'Arabic',
      title: 'Startup Refugees — Assistant',
      welcome: 'Welcome! How can we help you today? Choose one:',
      note: 'Note: only “Career Support” has actions in this prototype.',
      back: '← Back',
      placeholder: 'Ask the assistant...',
      send: 'Send',
      thinking: 'Thinking...',
      openSite: 'Open main site',
      careerSupport: '1) Career Support',
      businessSupport: '2) Business Support',
      skillsDevelopment: '3) Skills Development',
      rightToWork: '• Do I have right to work in Finland?',
      bookCoaching: '• Book CV / career coaching',
      trainings: '• Upcoming trainings & events',
      closeChat: 'Close chat',
      openChat: 'Open chat',
    },
    // instruction sent to the model
    languageInstruction: 'Please respond in English.',
    dir: 'ltr',
  },
  Finnish: {
    ui: {
      languageLabel: 'Kieli',
      auto: 'Automaattinen',
      english: 'Englanti',
      finnish: 'Suomi',
      swedish: 'Ruotsi',
      arabic: 'Arabia',
      title: 'Startup Refugees — Avustaja',
      welcome: 'Tervetuloa! Kuinka voimme auttaa sinua tänään? Valitse yksi:',
      note: 'Huom: vain “Ura-apu” sisältää toimintoja tässä prototyypissä.',
      back: '← Takaisin',
      placeholder: 'Kysy avustajalta...',
      send: 'Lähetä',
      thinking: 'Ajattelee...',
      openSite: 'Avaa pääsivusto',
      careerSupport: '1) Ura-apu',
      businessSupport: '2) Yritystuki',
      skillsDevelopment: '3) Taitojen kehittäminen',
      rightToWork: '• Onko minulla oikeus työskennellä Suomessa?',
      bookCoaching: '• Varaa CV-/uraohjaus',
      trainings: '• Tulevat koulutukset ja tapahtumat',
      closeChat: 'Sulje chat',
      openChat: 'Avaa chat',
    },
    languageInstruction: 'Vastaa suomeksi.',
    dir: 'ltr',
  },
  Swedish: {
    ui: {
      languageLabel: 'Språk',
      auto: 'Auto',
      english: 'Engelska',
      finnish: 'Finska',
      swedish: 'Svenska',
      arabic: 'Arabiska',
      title: 'Startup Refugees — Assistent',
      welcome: 'Välkommen! Hur kan vi hjälpa dig idag? Välj ett:',
      note: 'Obs: endast “Karriärstöd” har åtgärder i denna prototyp.',
      back: '← Tillbaka',
      placeholder: 'Fråga assistenten...',
      send: 'Skicka',
      thinking: 'Tänker...',
      openSite: 'Öppna huvudsidan',
      careerSupport: '1) Karriärstöd',
      businessSupport: '2) Affärsstöd',
      skillsDevelopment: '3) Kompetensutveckling',
      rightToWork: '• Har jag rätt att arbeta i Finland?',
      bookCoaching: '• Boka CV-/karriärcoaching',
      trainings: '• Kommande utbildningar & event',
      closeChat: 'Stäng chatten',
      openChat: 'Öppna chatten',
    },
    languageInstruction: 'Svara på svenska.',
    dir: 'ltr',
  },
  Arabic: {
    ui: {
      languageLabel: 'اللغة',
      auto: 'تلقائي',
      english: 'الإنجليزية',
      finnish: 'الفنلندية',
      swedish: 'السويدية',
      arabic: 'العربية',
      title: 'مساعد Startup Refugees',
      welcome: 'مرحبًا! كيف يمكننا مساعدتك اليوم؟ اختر واحدًا:',
      note: 'ملاحظة: فقط "دعم الوظيفة" يحتوي على إجراءات في هذا النموذج الأولي.',
      back: '← رجوع',
      placeholder: 'اسأل المساعد...',
      send: 'إرسال',
      thinking: 'يفكر...',
      openSite: 'فتح الموقع الرئيسي',
      careerSupport: '1) دعم الوظيفة',
      businessSupport: '2) دعم الأعمال',
      skillsDevelopment: '3) تطوير المهارات',
      rightToWork: '• هل لديّ حق العمل في فنلندا؟',
      bookCoaching: '• حجز جلسة سيرة ذاتية / إرشاد مهني',
      trainings: '• الدورات والفعاليات القادمة',
      closeChat: 'إغلاق الدردشة',
      openChat: 'فتح الدردشة',
    },
    languageInstruction: 'يرجى الرد باللغة العربية.',
    dir: 'rtl',
  },
}

/* =========================
   Component
   ========================= */
export default function ChatWidget() {
  const [open, setOpen] = React.useState(true)
  const [step, setStep] = React.useState('root')
  const [prompt, setPrompt] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [messages, setMessages] = React.useState([]) // { role: 'user'|'assistant', content }
  const [lang, setLang] = React.useState(
    () => localStorage.getItem('chat_lang') || 'English'
  )
  const scrollRef = React.useRef(null)

  const t = translations[lang] ?? translations.English
  const ui = t.ui

  // Persist language selection
  React.useEffect(() => {
    localStorage.setItem('chat_lang', lang)
  }, [lang])

  // Auto-scroll on new messages
  React.useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [messages, loading])

  const handleSend = async () => {
    const text = prompt.trim()
    if (!text || loading) return

    const nextHistory = [...messages, { role: 'user', content: text }]
    setMessages(nextHistory)
    setPrompt('')
    setLoading(true)

    try {
      // Language context: if "Auto" we send no context; otherwise instruct the assistant to respond in the chosen language
      const isAuto = lang === 'auto' || !translations[lang]
      const languageContext = isAuto ? '' : t.languageInstruction
      const res = await askAI(text, nextHistory, languageContext)
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: res.answer },
      ])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Error: ${err?.message || 'Request failed'}`,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Fab
        color="primary"
        onClick={() => setOpen((v) => !v)}
        sx={{
          position: 'fixed',
          right: 20,
          bottom: 20,
          zIndex: 1300,
          boxShadow: '0 12px 30px rgba(0,0,0,.18)',
        }}
        aria-label={open ? ui.closeChat : ui.openChat}
      >
        {open ? <CloseIcon /> : <ChatBubbleOutlineIcon />}
      </Fab>

      {open && (
        <Paper
          elevation={0}
          sx={{
            position: 'fixed',
            right: 20,
            bottom: 88,
            width: { xs: '92vw', sm: 420 },
            maxHeight: '78vh',
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 3,
            overflow: 'hidden',
            border: '1px solid rgba(233,164,138,.45)',
            boxShadow: '0 20px 50px rgba(0,0,0,.20)',
            backdropFilter: 'saturate(120%) blur(4px)',
            backgroundColor: '#fff',
            zIndex: 1299,
          }}
        >
          {/* Header with language selector */}
          <Box
            sx={{
              px: 2,
              py: 1.75,
              bgcolor: '#fff',
              borderBottom: '1px solid rgba(233,164,138,.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1,
            }}
          >
            <Typography variant="subtitle1" fontWeight={800} sx={{ mr: 1 }}>
              {ui.title}
            </Typography>

            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel id="lang-label">{ui.languageLabel}</InputLabel>
              <Select
                labelId="lang-label"
                label={ui.languageLabel}
                value={lang}
                onChange={(e) => setLang(e.target.value)}
              >
                <MenuItem value="auto">{ui.auto}</MenuItem>
                <MenuItem value="English">{ui.english}</MenuItem>
                <MenuItem value="Finnish">{ui.finnish}</MenuItem>
                <MenuItem value="Swedish">{ui.swedish}</MenuItem>
                <MenuItem value="Arabic">{ui.arabic}</MenuItem>
              </Select>
            </FormControl>

            <IconButton size="small" onClick={() => setOpen(false)}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>

          {/* Body */}
          <Box sx={{ p: 1.5, overflow: 'auto' }} ref={scrollRef} dir={t.dir}>
            {step === 'root' && (
              <Stack spacing={1.25}>
                <Paper variant="outlined" sx={{ p: 1.25, bgcolor: 'grey.50' }}>
                  <Typography variant="body2">{ui.welcome}</Typography>
                </Paper>

                <Button
                  fullWidth
                  variant="outlined"
                  color="primary"
                  sx={{
                    py: 1.2,
                    textTransform: 'uppercase',
                    borderWidth: 2,
                    borderColor: 'rgba(233,164,138,.8)',
                    '&:hover': {
                      backgroundColor: 'rgba(233,164,138,.10)',
                      borderColor: 'rgba(233,164,138,1)',
                    },
                  }}
                  onClick={() => setStep('career')}
                >
                  {ui.careerSupport}
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  color="primary"
                  sx={{
                    py: 1.2,
                    textTransform: 'uppercase',
                    borderWidth: 2,
                    borderColor: 'rgba(233,164,138,.8)',
                    '&:hover': {
                      backgroundColor: 'rgba(233,164,138,.10)',
                      borderColor: 'rgba(233,164,138,1)',
                    },
                  }}
                  onClick={() => setStep('business')}
                >
                  {ui.businessSupport}
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  color="primary"
                  sx={{
                    py: 1.2,
                    textTransform: 'uppercase',
                    borderWidth: 2,
                    borderColor: 'rgba(233,164,138,.8)',
                    '&:hover': {
                      backgroundColor: 'rgba(233,164,138,.10)',
                      borderColor: 'rgba(233,164,138,1)',
                    },
                  }}
                  onClick={() => setStep('skills')}
                >
                  {ui.skillsDevelopment}
                </Button>

                <Typography variant="caption" color="text.secondary">
                  {ui.note}
                </Typography>
              </Stack>
            )}

            {step === 'career' && (
              <Stack spacing={1.25}>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 1.25,
                    bgcolor: '#FFF7F3',
                    borderColor: 'rgba(233,164,138,.6)',
                  }}
                >
                  <Typography variant="body2">{ui.welcome}</Typography>
                </Paper>

                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  sx={{ py: 1.1, fontWeight: 800 }}
                >
                  {ui.rightToWork}
                </Button>

                <Button fullWidth variant="outlined">
                  {ui.bookCoaching}
                </Button>

                <Button fullWidth variant="outlined">
                  {ui.trainings}
                </Button>

                <Divider />

                <Button
                  fullWidth
                  variant="text"
                  endIcon={<OpenInNewIcon />}
                  href="https://startuprefugees.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  {ui.openSite}
                </Button>
              </Stack>
            )}

            {step !== 'root' && (
              <Box sx={{ pt: 1 }}>
                <Button onClick={() => setStep('root')} size="small">
                  {ui.back}
                </Button>
              </Box>
            )}

            {/* Transcript */}
            {messages.length > 0 && (
              <Stack spacing={1} sx={{ mb: 1 }}>
                {messages.map((m, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: 'flex',
                      justifyContent:
                        m.role === 'user' ? 'flex-end' : 'flex-start',
                    }}
                  >
                    <Paper
                      variant="outlined"
                      sx={{
                        px: 1.25,
                        py: 0.9,
                        maxWidth: '85%',
                        bgcolor: m.role === 'user' ? '#FFF0EB' : 'grey.50',
                        borderColor:
                          m.role === 'user'
                            ? 'rgba(233,164,138,.6)'
                            : 'rgba(0,0,0,.08)',
                      }}
                    >
                      <Typography variant="body2" whiteSpace="pre-wrap">
                        {m.content}
                      </Typography>
                    </Paper>
                  </Box>
                ))}
                {loading && (
                  <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
                    <Paper
                      variant="outlined"
                      sx={{ px: 1.25, py: 0.9, bgcolor: 'grey.50' }}
                    >
                      <Stack direction="row" spacing={1} alignItems="center">
                        <CircularProgress size={14} thickness={6} />
                        <Typography variant="caption" color="text.secondary">
                          {ui.thinking}
                        </Typography>
                      </Stack>
                    </Paper>
                  </Box>
                )}
                <Divider />
              </Stack>
            )}

            {/* Input */}
            <Divider sx={{ my: 1 }} />
            <Stack direction="row" spacing={1}>
              <TextField
                size="small"
                fullWidth
                placeholder={ui.placeholder}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={async (e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    await handleSend()
                  }
                }}
                disabled={loading}
                inputProps={{ dir: t.dir }}
              />
              <Button
                variant="contained"
                disabled={loading || !prompt.trim()}
                onClick={handleSend}
              >
                {ui.send}
              </Button>
            </Stack>
          </Box>
        </Paper>
      )}
    </>
  )
}
