/**
 * Question event handlers.
 * Handles: question.asked
 */

import type { PluginEvent } from "./types.js";
import type { HandlerContext } from "./event-handlers.js";

// ─── question.asked ───────────────────────────────────────────────────────────

export async function handleQuestionAsked(
  ctx: HandlerContext,
  sid: string,
  e: PluginEvent,
): Promise<void> {
  const { log, getSession, writeStatusFile, nudge, clearTimer } = ctx;
  const props = e.properties as Record<string, unknown>;
  // PATCH: 禁止代答 question 弹窗（上游会盲选第一项）；只挂起恢复守护等用户操作
  log('question.asked:', props?.id, 'session:', sid, '- waiting for user answer, auto-reply disabled');
  const s = getSession(sid);
  s.lastOutputAt = Date.now();
  s.lastProgressAt = Date.now();
  s.pendingQuestion = true;
  s.questionAskedAt = Date.now();
  nudge.cancelNudge(sid);
  clearTimer(sid);
  writeStatusFile(sid);
}
