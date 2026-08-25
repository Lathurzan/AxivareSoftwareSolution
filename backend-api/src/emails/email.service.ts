import nodemailer from 'nodemailer';
import { env } from '../config/env.config';
import { logger } from '../logs/logger';

export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_PORT === 465,
      auth: env.SMTP_USER
        ? {
            user: env.SMTP_USER,
            pass: env.SMTP_PASS,
          }
        : undefined,
    });
  }

  private async sendMail(to: string, subject: string, html: string, text?: string): Promise<boolean> {
    try {
      if (env.NODE_ENV === 'test') {
        logger.info({ to, subject }, 'Mock email sent in test mode');
        return true;
      }

      await this.transporter.sendMail({
        from: `"Axivare Software Solutions" <${env.SMTP_USER || 'noreply@axivare.com'}>`,
        to,
        subject,
        html,
        text: text || html.replace(/<[^>]*>?/gm, ''),
      });

      logger.info({ to, subject }, 'Email sent successfully');
      return true;
    } catch (error) {
      logger.error({ error, to, subject }, 'Failed to send email');
      return false;
    }
  }

  public async sendContactFormResponse(toEmail: string, name: string): Promise<boolean> {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
        <h2 style="color: #0052cc;">Thank You for Contacting Axivare</h2>
        <p>Dear ${name},</p>
        <p>We have received your message and our team will get back to you within 24 business hours.</p>
        <br/>
        <p>Best regards,<br/><strong>Axivare Team</strong></p>
      </div>
    `;
    return this.sendMail(toEmail, 'Thank you for contacting Axivare Software Solutions', html);
  }

  public async sendNewsletterWelcome(toEmail: string): Promise<boolean> {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #0052cc;">Welcome to Axivare Newsletter</h2>
        <p>You have successfully subscribed to our tech insights and company updates.</p>
      </div>
    `;
    return this.sendMail(toEmail, 'Welcome to Axivare Newsletter', html);
  }

  public async sendCareerApplicationConfirmation(toEmail: string, name: string, jobTitle: string): Promise<boolean> {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #0052cc;">Application Received</h2>
        <p>Dear ${name},</p>
        <p>Thank you for applying for the position of <strong>${jobTitle}</strong> at Axivare Software Solutions.</p>
        <p>Our talent acquisition team is reviewing your profile and will contact you shortly.</p>
      </div>
    `;
    return this.sendMail(toEmail, `Application Received: ${jobTitle}`, html);
  }

  public async sendAdminNotification(toEmail: string, title: string, content: string): Promise<boolean> {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <h3 style="color: #d93025;">Admin Notification: ${title}</h3>
        <p>${content}</p>
      </div>
    `;
    return this.sendMail(toEmail, `[Admin Alert] ${title}`, html);
  }

  public async sendPasswordResetEmail(toEmail: string, resetToken: string): Promise<boolean> {
    const resetUrl = `${env.ADMIN_URL}/reset-password?token=${resetToken}`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #0052cc;">Reset Your Password</h2>
        <p>Click the link below to reset your Axivare Admin password:</p>
        <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background-color: #0052cc; color: white; text-decoration: none; border-radius: 4px;">Reset Password</a>
        <p>If you did not request this, please ignore this email.</p>
      </div>
    `;
    return this.sendMail(toEmail, 'Password Reset Request - Axivare', html);
  }

  public async sendWelcomeEmail(toEmail: string, name: string): Promise<boolean> {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #0052cc;">Welcome to Axivare Platform</h2>
        <p>Hello ${name},</p>
        <p>Your admin account has been created. You can now log into the admin dashboard.</p>
      </div>
    `;
    return this.sendMail(toEmail, 'Welcome to Axivare Platform', html);
  }
}

export const emailService = new EmailService();
