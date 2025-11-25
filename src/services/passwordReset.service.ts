import apiClient from '@/services/http/apiClient';
      import type {
          PasswordResetRequestDto,
          PasswordResetVerifyDto,
          PasswordResetConfirmDto
      } from '@/shared/types/passwordReset.types';

      export class PasswordResetService {
        static async requestReset(dto: PasswordResetRequestDto): Promise<void> {
          try {
            await apiClient.post('/password-reset/request', dto);
          } catch (error) {
            throw new Error('Erreur lors de la demande de réinitialisation');
          }
        }

        static async verifyCode(dto: PasswordResetVerifyDto): Promise<void> {
          try {
            await apiClient.post('/password-reset/verify', dto);
          } catch (error) {
            throw new Error('Code invalide ou expiré');
          }
        }

        static async confirmReset(dto: PasswordResetConfirmDto): Promise<void> {
          try {
            await apiClient.post('/password-reset/confirm', dto);
          } catch (error) {
            throw new Error('Erreur lors de la réinitialisation');
          }
        }
      }