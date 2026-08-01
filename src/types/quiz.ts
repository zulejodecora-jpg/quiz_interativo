export type BlockType =
  // Campos de formulário
  | 'field_text' | 'field_email' | 'field_phone' | 'field_number' | 'field_textarea'
  // Perguntas
  | 'single_choice' | 'multi_choice' | 'yes_no' | 'scale'
  // Mídia
  | 'text_block' | 'image' | 'video'
  // Conversão
  | 'button' | 'final_capture' | 'result'
  // Persuasão
  | 'alert' | 'loading' | 'level' | 'testimonials' | 'countdown'
  // Utilitário
  | 'spacer'

export interface BlockOption {
  id: string
  label: string
  emoji?: string
  image_url?: string
  points?: number            // soma na pontuação do lead
  goto_page_id?: string | null // desvio condicional
}

export interface ScoreRange {
  min: number
  max: number
  goto_page_id?: string | null
}

export interface TestimonialItem {
  id: string
  name: string
  photo_url?: string
  text: string
  stars?: number
}

export interface BlockConfig {
  // ── Campos ──
  label?: string
  placeholder?: string
  required?: boolean

  // ── Perguntas ──
  question?: string
  subtitle?: string
  options?: BlockOption[]
  scale_min?: number
  scale_max?: number

  // ── Texto / mídia ──
  content?: string
  text_align?: 'left' | 'center' | 'right'
  image_url?: string
  image_size?: 'small' | 'medium' | 'large' | 'full'
  video_url?: string

  // ── Botão ──
  button_text?: string
  button_action?: 'next_page' | 'external_url' | 'submit'
  button_url?: string
  button_color?: string
  button_size?: 'sm' | 'md' | 'lg'

  // ── Captura final ──
  show_name?: boolean
  show_email?: boolean
  show_phone?: boolean
  submit_text?: string

  // ── Resultado ──
  title?: string
  description?: string          // aceita {{score}} e {{name}}
  show_score?: boolean
  score_display_text?: string   // aceita {{score}}
  score_ranges?: ScoreRange[]
  cta_text?: string
  cta_url?: string

  // ── Integrações (botão e captura final) ──
  webhook_enabled?: boolean
  webhook_url?: string
  webhook_send_name?: boolean
  webhook_send_email?: boolean
  webhook_send_phone?: boolean
  webhook_send_answers?: boolean
  webhook_send_score?: boolean

  // ── Pixel por etapa ──
  pixel_event?: 'Lead' | 'CompleteRegistration' | 'InitiateCheckout' | 'Purchase' | 'custom' | 'none'
  pixel_event_custom?: string

  // ── Persuasão ──
  alert_text?: string
  alert_variant?: 'info' | 'success' | 'warning' | 'danger'
  loading_text?: string
  loading_seconds?: number
  loading_auto_advance?: boolean
  level_label?: string
  level_percent?: number
  level_color?: string
  testimonials_title?: string
  testimonials?: TestimonialItem[]
  countdown_mode?: 'date' | 'evergreen'
  countdown_target?: string      // ISO, quando mode = 'date'
  countdown_minutes?: number     // quando mode = 'evergreen'
  countdown_text?: string

  // ── Universal ──
  appear_delay?: number          // segundos até o bloco surgir (efeito conversa)
  spacer_height?: number         // px
}

export interface QuizBlock {
  id: string
  type: BlockType
  order: number
  config: BlockConfig
}

export interface QuizPage {
  id: string
  title: string
  order: number
  blocks: QuizBlock[]
}

export interface QuizTheme {
  preset?: 'clean' | 'dark' | 'gradient' | 'minimal' | 'bold'
  font?: 'inter' | 'poppins' | 'playfair' | 'montserrat'
  bg_type?: 'color' | 'gradient' | 'image'
  bg_value?: string
  card_style?: 'flat' | 'shadow' | 'glass'
  button_radius?: 'none' | 'md' | 'full'
  dark_mode?: boolean
}

export interface QuizSettings {
  title?: string
  primary_color?: string
  logo_url?: string
  show_progress?: boolean
  theme?: QuizTheme
  pixel_id?: string
}

export interface QuizData {
  version: 2
  pages: QuizPage[]
  settings: QuizSettings
}

/** Linha da tabela `quizzes`. */
export interface QuizRow {
  id: string
  user_id: string
  title: string
  slug: string
  published: boolean
  quiz_data: QuizData | null
  views_count: number
  meta_title: string | null
  meta_description: string | null
  og_image_url: string | null
  created_at: string
  updated_at: string
}

export type LeadStatus = 'in_progress' | 'completed' | 'abandoned'

export type LeadEventType =
  | 'page_viewed'
  | 'choice_selected'
  | 'text_entered'
  | 'button_clicked'
  | 'form_submitted'
  | 'quiz_completed'

/** Resposta de um bloco. Escolha única guarda o id da opção; múltipla, uma lista. */
export type AnswerValue = string | string[] | number

/** Linha da tabela `quiz_leads`. */
export interface QuizLeadRow {
  id: string
  quiz_id: string
  user_id: string
  started_at: string
  last_activity_at: string
  status: LeadStatus
  current_page_id: string | null
  score: number
  result_shown: string | null
  answers: Record<string, AnswerValue>
  name: string | null
  email: string | null
  phone: string | null
  utm_source: string | null
  utm_medium: string | null
  utm_campaign: string | null
}

/** Linha da tabela `quiz_lead_events`. */
export interface QuizLeadEventRow {
  id: string
  lead_id: string
  quiz_id: string
  user_id: string
  page_id: string
  block_id: string | null
  event_type: LeadEventType
  value: Record<string, unknown>
  created_at: string
}
