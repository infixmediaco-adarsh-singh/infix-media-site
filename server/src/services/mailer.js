import nodemailer from 'nodemailer';
import { config } from '../config/env.js';

let transporter = null;

function getTransporter() {
  if (!config.smtp.host || !config.smtp.user) {
    console.warn('[mail] SMTP not configured — emails will be skipped');
    return null;
  }
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.secure,
      auth: { user: config.smtp.user, pass: config.smtp.pass },
    });
  }
  return transporter;
}

function shell(title, body) {
  return `<!doctype html><html><body style="margin:0;padding:0;background:#07050F;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#07050F;padding:32px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:#0d0a1a;border:1px solid #2a2440;border-radius:16px;overflow:hidden;">
        <tr><td style="padding:28px 32px;border-bottom:1px solid #2a2440;">
          <span style="font-size:20px;font-weight:800;letter-spacing:2px;color:#FFFFFF;">INFIX<span style="color:#A855F7;">.</span></span>
          <span style="display:block;font-size:12px;color:#8f87ad;margin-top:4px;">${title}</span>
        </td></tr>
        <tr><td style="padding:32px;color:#d8d4e8;font-size:14px;line-height:1.7;">${body}</td></tr>
        <tr><td style="padding:20px 32px;border-top:1px solid #2a2440;font-size:11px;color:#6b6486;">
          © ${new Date().getFullYear()} Infix Media · This message was sent from the infixmedia.com website.
        </td></tr>
      </table>
    </td></tr></table></body></html>`;
}

function row(label, value) {
  if (!value) return '';
  return `<tr><td style="padding:6px 0;color:#8f87ad;font-size:12px;vertical-align:top;width:150px;">${label}</td>
  <td style="padding:6px 0;color:#ffffff;font-size:14px;">${value}</td></tr>`;
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function fmtDate(d) {
  if (!d) return '';
  try {
    return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch {
    return String(d);
  }
}

export async function sendEnquiryEmails(enquiry) {
  const tx = getTransporter();
  if (!tx) return;

  const e = enquiry;

  const adminBody = `
    <h2 style="color:#fff;margin:0 0 16px;font-size:18px;">New enquiry — ${esc(e.name)}</h2>
    <table cellpadding="0" cellspacing="0" style="width:100%;">
      ${row('Name', esc(e.name))}
      ${row('Email', `<a href="mailto:${esc(e.email)}" style="color:#A855F7;">${esc(e.email)}</a>`)}
      ${row('Phone / WhatsApp', `<a href="https://wa.me/${esc(e.phone.replace(/\D/g, ''))}" style="color:#A855F7;">${esc(e.phone)}</a>`)}
      ${row('Company', esc(e.company))}
      ${row('Job title', esc(e.jobTitle))}
      ${row('Website / Social', esc(e.websiteOrSocial))}
      ${row('Services', esc((e.services || []).join(', ')))}
      ${row('Project type', e.projectType === 'existing' ? 'Existing brand' : 'New project')}
      ${row('Budget range', esc(e.budgetRange))}
      ${row('Expected start', fmtDate(e.startDate))}
      ${row('Deadline', fmtDate(e.deadline))}
      ${row('Referral source', esc(e.referralSource))}
      ${row('Preferred contact', esc(e.contactMethod))}
      ${row('Best time', esc(e.bestTime))}
      ${row('Brief link', e.briefLink ? `<a href="${esc(e.briefLink)}" style="color:#A855F7;">${esc(e.briefLink)}</a>` : '')}
    </table>
    <p style="margin:18px 0 6px;color:#8f87ad;font-size:12px;">PROJECT DESCRIPTION</p>
    <p style="margin:0;background:#161226;border:1px solid #2a2440;border-radius:10px;padding:14px;color:#fff;">${esc(e.description)}</p>`;

  const clientBody = `
    <h2 style="color:#fff;margin:0 0 12px;font-size:18px;">Thanks, ${esc(e.name)} — we've got it.</h2>
    <p style="margin:0 0 12px;">Your brief just landed in our studio. A strategist from the Infix Media team will reach out via ${esc(e.contactMethod)} within <strong style="color:#fff;">24 hours</strong>.</p>
    <p style="margin:0 0 12px;color:#8f87ad;">Here's what you sent us:</p>
    <table cellpadding="0" cellspacing="0" style="width:100%;">
      ${row('Services', esc((e.services || []).join(', ')))}
      ${row('Budget range', esc(e.budgetRange))}
      ${row('Expected start', fmtDate(e.startDate))}
      ${row('Deadline', fmtDate(e.deadline))}
    </table>
    <p style="margin:18px 0 0;">No spam. Ever. If you didn't send this, you can ignore this email.</p>`;

  await Promise.allSettled([
    tx.sendMail({
      from: `"${config.smtp.fromName}" <${config.smtp.user}>`,
      to: config.agencyEmail,
      replyTo: e.email,
      subject: `🚀 New Enquiry: ${e.name}${e.company ? ` — ${e.company}` : ''} [${(e.services || [])[0] || 'General'}]`,
      html: shell('New enquiry received', adminBody),
    }),
    tx.sendMail({
      from: `"${config.smtp.fromName}" <${config.smtp.user}>`,
      to: e.email,
      subject: "We received your brief — Infix Media",
      html: shell('Enquiry confirmation', clientBody),
    }),
  ]);
}
