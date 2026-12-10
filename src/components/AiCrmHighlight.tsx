import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BarChart3,
  Bell,
  CheckCircle2,
  ListChecks,
  MessageSquare,
  Sparkles,
  Users,
} from 'lucide-react';
import { CRM_HIGHLIGHT_FEATURES, CRM_SAMPLE_DATA } from '../data/siteData';

interface AiCrmHighlightProps {
  onExploreCrm: () => void;
}

type CrmTab = 'overview' | 'activity' | 'tasks';
const EASE = [0.16, 1, 0.3, 1] as const;

const LEAD_INSIGHTS: Record<string, { summary: string; nextAction: string; whatsappSnippet: string }> = {
  'act-1': {
    summary: 'High purchase intent detected: requested custom CRM + WhatsApp automation for 18 sales reps.',
    nextAction: 'Discovery call confirmed for Thursday at 11:30 AM.',
    whatsappSnippet: '"We need automated lead routing from our property portals directly to WhatsApp."',
  },
  'act-2': {
    summary: 'B2B industrial manufacturer looking to replace spreadsheet inquiry tracking with a unified portal.',
    nextAction: 'Proposal PDF sent; automated follow-up scheduled in 24 hours.',
    whatsappSnippet: '"Please include multi-currency export inquiry tracking in the custom CRM scope."',
  },
  'act-3': {
    summary: 'Multi-property hospitality group evaluating automated booking inquiry replies and guest reminders.',
    nextAction: 'Awaiting feedback on phase-one implementation timeline.',
    whatsappSnippet: '"Can your AI assistant qualify group bookings and notify our desk manager?"',
  },
  'act-4': {
    summary: 'Organic search visitor inquiring about portfolio website redesign + consultation booking automation.',
    nextAction: 'Assigned to design & strategy specialist for initial brief call.',
    whatsappSnippet: '"Looking for a clean interior studio website that feeds leads into one dashboard."',
  },
};

export function AiCrmHighlight({ onExploreCrm }: AiCrmHighlightProps) {
  const [activeTab, setActiveTab] = useState<CrmTab>('overview');
  const [channelFilter, setChannelFilter] = useState<'All' | 'WhatsApp AI' | 'Web Form' | 'Organic SEO'>('All');
  const [selectedLeadId, setSelectedLeadId] = useState<string>(CRM_SAMPLE_DATA.recentActivity[0].id);

  const filteredActivity =
    channelFilter === 'All'
      ? CRM_SAMPLE_DATA.recentActivity
      : CRM_SAMPLE_DATA.recentActivity.filter((item) => item.channel === channelFilter);

  const selectedLead =
    CRM_SAMPLE_DATA.recentActivity.find((item) => item.id === selectedLeadId) ??
    CRM_SAMPLE_DATA.recentActivity[0];
  const selectedLeadInsight = LEAD_INSIGHTS[selectedLead.id] ?? LEAD_INSIGHTS['act-1'];

  return (
    <section
      id="ai-crm"
      className="relative overflow-hidden border-b border-slate-800 bg-[#070B14] py-16 text-slate-100 sm:py-24"
    >
      {/* Subtle top-lit ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-blue-600/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Intro */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="text-sm font-medium tracking-wide text-blue-400">
              Customizable AI-Powered CRM Solution
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Your Business. One Intelligent CRM.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              Manage leads, track customers, automate follow-ups, and understand your business
              performance from one intelligent platform—custom-built and configured around your
              exact sales workflow.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
            <button
              type="button"
              onClick={onExploreCrm}
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 cursor-pointer"
            >
              <span>Explore Our AI CRM</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
            <p className="text-xs text-slate-400">
              Tailored deployment for your sales team · Illustrative sample data shown below
            </p>
          </div>
        </motion.div>

        {/* Realistic Interactive CRM Workspace Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="mt-12 overflow-hidden rounded-xl border border-white/12 bg-slate-900/95 shadow-2xl"
        >
          {/* Mockup Header Bar */}
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <div>
              <p className="font-display text-sm font-semibold text-white">
                TeamaxAI CRM Workspace
              </p>
              <p className="text-xs text-slate-400">
                Interactive sample preview · Click any tab or customer row to inspect AI lead intelligence
              </p>
            </div>

            <div
              role="tablist"
              aria-label="CRM Preview Views"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-slate-950 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'overview'}
                onClick={() => setActiveTab('overview')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeTab === 'overview'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Pipeline & Overview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'activity'}
                onClick={() => setActiveTab('activity')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeTab === 'activity'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Customer Activity
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'tasks'}
                onClick={() => setActiveTab('tasks')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeTab === 'tasks'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Follow-Up Tasks
              </button>
            </div>
          </div>

          {/* 4-Column KPI Row */}
          <div className="grid grid-cols-1 divide-y divide-slate-800 border-b border-slate-800 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {CRM_SAMPLE_DATA.kpis.map((kpi) => (
              <div key={kpi.label} className="p-5 sm:p-6">
                <p className="text-xs font-medium text-slate-400">{kpi.label}</p>
                <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                  {kpi.value}
                </p>
                <p className="mt-1.5 text-xs font-medium text-blue-400 tabular-nums">{kpi.delta}</p>
                <p className="mt-0.5 text-xs text-slate-400">{kpi.helper}</p>
              </div>
            ))}
          </div>

          {/* Interactive Workspace Body */}
          <div className="p-5 sm:p-6">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Sales Pipeline + Trend Sparkline */}
                <div className="lg:col-span-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                      <BarChart3 className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <span>Sales Pipeline Distribution</span>
                    </h3>
                    <span className="text-xs text-slate-400">Sample stage volume</span>
                  </div>

                  <div className="mt-5 space-y-4">
                    {CRM_SAMPLE_DATA.pipelineStages.map((stage) => (
                      <div key={stage.stage}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-200">{stage.stage}</span>
                          <span className="font-mono text-slate-300 tabular-nums">
                            {stage.count} deals · {stage.value}
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-300"
                            style={{ width: `${stage.share}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Mini Sample Conversion Velocity Chart */}
                  <div className="mt-6 rounded-lg border border-slate-800 bg-slate-950/70 p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-300">
                        Weekly Qualified Lead Velocity (Sample)
                      </span>
                      <span className="font-mono text-blue-400 tabular-nums">+18.4%</span>
                    </div>
                    <svg viewBox="0 0 320 48" className="mt-3 h-11 w-full" aria-hidden="true">
                      <path
                        d="M 4 40 L 56 34 L 108 37 L 160 24 L 212 21 L 264 12 L 316 6"
                        fill="none"
                        stroke="#3B82F6"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M 4 40 L 56 34 L 108 37 L 160 24 L 212 21 L 264 12 L 316 6 L 316 46 L 4 46 Z"
                        fill="rgba(59, 130, 246, 0.14)"
                      />
                    </svg>
                  </div>
                </div>

                {/* Interactive Recent Customer Activity + Lead Inspector */}
                <div className="border-t border-slate-800 pt-6 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                      <MessageSquare className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <span>Recent Customer Activity</span>
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab('activity')}
                      className="text-xs font-medium text-blue-400 hover:text-blue-300 cursor-pointer"
                    >
                      Open full table
                    </button>
                  </div>

                  <div className="mt-4 divide-y divide-slate-800">
                    {CRM_SAMPLE_DATA.recentActivity.map((item) => {
                      const active = item.id === selectedLead.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedLeadId(item.id)}
                          className={`w-full py-3 text-left transition-colors cursor-pointer ${
                            active ? 'bg-slate-800/60 px-3 -mx-3 rounded-lg' : 'hover:bg-slate-800/30'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-sm font-semibold text-white">
                              {item.leadName}{' '}
                              <span className="font-normal text-slate-400">· {item.company}</span>
                            </p>
                            <span className="font-mono text-xs text-blue-400 tabular-nums shrink-0">
                              Score {item.score}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-300">
                            {item.action}
                          </p>
                          <p className="mt-1 text-xs text-slate-500 tabular-nums">
                            {item.channel} · {item.stage} · {item.time}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Interactive AI Lead Intelligence Card */}
                  <div className="mt-4 rounded-lg border border-blue-500/30 bg-slate-950 p-4">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-medium text-blue-400">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>AI Insight · {selectedLead.leadName}</span>
                      </span>
                      <span className="font-mono text-slate-400 tabular-nums">
                        {selectedLead.stage}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-200">
                      {selectedLeadInsight.summary}
                    </p>
                    <p className="mt-2 rounded-md border border-slate-800 bg-slate-900 px-3 py-2 text-xs italic text-slate-300">
                      {selectedLeadInsight.whatsappSnippet}
                    </p>
                    <p className="mt-2 text-xs font-medium text-blue-400">
                      Next Action: {selectedLeadInsight.nextAction}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'activity' && (
              <div>
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <h3 className="font-display text-sm font-semibold text-white">
                    Lead Qualification & Interaction Log
                  </h3>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['All', 'WhatsApp AI', 'Web Form', 'Organic SEO'] as const).map((channel) => (
                      <button
                        key={channel}
                        type="button"
                        onClick={() => setChannelFilter(channel)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          channelFilter === channel
                            ? 'bg-slate-800 text-white border border-slate-700'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {channel}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left text-sm">
                    <thead className="border-b border-slate-800 text-xs text-slate-400">
                      <tr>
                        <th className="py-2.5 pr-4 font-medium">Lead & Business</th>
                        <th className="py-2.5 pr-4 font-medium">Source Channel</th>
                        <th className="py-2.5 pr-4 font-medium">Pipeline Stage</th>
                        <th className="py-2.5 pr-4 font-medium text-right">AI Score</th>
                        <th className="py-2.5 font-medium text-right">Updated</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {filteredActivity.map((row) => (
                        <tr
                          key={row.id}
                          onClick={() => {
                            setSelectedLeadId(row.id);
                            setActiveTab('overview');
                          }}
                          className="cursor-pointer transition-colors hover:bg-slate-800/50"
                        >
                          <td className="py-3 pr-4">
                            <p className="font-medium text-white">{row.leadName}</p>
                            <p className="text-xs text-slate-400">{row.company}</p>
                          </td>
                          <td className="py-3 pr-4 text-xs text-slate-300">{row.channel}</td>
                          <td className="py-3 pr-4 text-xs text-slate-300">{row.stage}</td>
                          <td className="py-3 pr-4 text-right font-mono text-xs font-medium text-blue-400 tabular-nums">
                            {row.score}/100
                          </td>
                          <td className="py-3 text-right font-mono text-xs text-slate-400 tabular-nums">
                            {row.time}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'tasks' && (
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                    <ListChecks className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    <span>Automated Follow-Up & Reminder Queue</span>
                  </h3>
                  <span className="text-xs text-slate-400">Team assignment & SLA tracking</span>
                </div>

                <div className="mt-4 divide-y divide-slate-800">
                  {CRM_SAMPLE_DATA.followUpTasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-medium text-white">{task.task}</p>
                          <p className="mt-0.5 text-xs text-slate-400">
                            Assigned to {task.owner} · Priority: {task.priority}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-slate-300 tabular-nums sm:text-right">
                        {task.due}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* CRM Capabilities Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-slate-800 pt-10 md:grid-cols-2 lg:grid-cols-3">
          {CRM_HIGHLIGHT_FEATURES.map((feature, idx) => (
            <div key={feature.title} className="flex flex-col">
              <div className="flex items-center gap-2.5 text-xs font-medium text-blue-400">
                <span className="font-mono tabular-nums">0{idx + 1}</span>
                <span aria-hidden="true">·</span>
                <span>CRM Module</span>
              </div>
              <h3 className="mt-2 font-display text-base font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{feature.detail}</p>
            </div>
          ))}
        </div>

        {/* Concise full-feature summary bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/70 px-5 py-4 text-xs text-slate-300">
          <div className="flex items-center gap-2.5">
            <Users className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
            <span>
              Includes Team & Employee Management, Customer Interaction History, Automated
              Notifications, and Business Analytics Reports.
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-400 shrink-0">
            <Bell className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            <span>Built & customized to your workflow</span>
          </div>
        </div>
      </div>
    </section>
  );
}
