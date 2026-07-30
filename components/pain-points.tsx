"use client"

import { motion } from "framer-motion"
import { CalendarX, Wallet, MessageSquare, HelpCircle } from "lucide-react"

const pains = [
  {
    icon: CalendarX,
    title: "You miss the good stuff",
    body: "The deal two streets away, the gig, the night everyone talks about after. You always hear too late.",
  },
  {
    icon: Wallet,
    title: "£14 a cocktail, blind",
    body: "No idea if it's worth it until the card machine beeps. No deals, no warning.",
  },
  {
    icon: MessageSquare,
    title: "Group chat chaos",
    body: "\"Where are we going?\" x47 messages. Nobody decides. The night drifts.",
  },
  {
    icon: HelpCircle,
    title: "You never know the vibe",
    body: "Show up and it's dead. Or rammed. You find out the hard way, every time.",
  },
]

export function PainPoints() {
  return (
    <section className="border-y border-hairline bg-ink2 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-mute">
            Let&apos;s be honest
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-balance text-cream sm:text-4xl">
            Going out got <span className="text-flame">complicated.</span>
          </h2>
          <p className="mt-3 leading-relaxed text-cream2">
            The apps you&apos;ve got book tables and order taxis. None of them
            actually fix the night itself.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {pains.map((pain, i) => (
            <motion.div
              key={pain.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="flex gap-4 rounded-2xl border border-hairline bg-ink p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mute/10 text-mute">
                <pain.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-cream">
                  {pain.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-cream2">
                  {pain.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
