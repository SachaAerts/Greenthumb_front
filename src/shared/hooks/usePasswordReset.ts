import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PasswordResetService } from '@/services/passwordReset.service';
import type {
    PasswordResetRequestDto,
    PasswordResetVerifyDto,
    PasswordResetConfirmDto
} from '@/shared/types/passwordReset.types';

export const usePasswordReset = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
    useNavigate();

    const requestReset = async (dto: PasswordResetRequestDto, onSuccess?: () => void) => {
        setLoading(true);
        setError(null);

        try {
            await PasswordResetService.requestReset(dto);
            onSuccess?.();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur s\'est produite');
        } finally {
            setLoading(false);
        }
    };
    const verifyCode = async (dto: PasswordResetVerifyDto, onSuccess?: () => void) => {
    setLoading(true);
    setError(null);

    try {
      await PasswordResetService.verifyCode(dto);
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Code invalide ou expiré');
    } finally {
      setLoading(false);
    }
  };

  const confirmReset = async (dto: PasswordResetConfirmDto, onSuccess?: () => void) => {
    setLoading(true);
    setError(null);

    try {
      await PasswordResetService.confirmReset(dto);
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la réinitialisation');
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    requestReset,
    verifyCode,
    confirmReset,
    clearError: () => setError(null),
  };
};