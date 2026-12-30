import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  useRemoveProfilePicture,
  useUpdateProfile,
  useUpdateProfilePicture,
} from '@/api/hooks/users/useSettingsService';
import type { User } from '@/api/types';
import ImagePlusIcon from '@/assets/icons/image-plus.svg?react';
import { Button } from '@/components/atoms';
import { FormField } from '@/components/molecules';
import { showApiError } from '@/utils/validation';
import styles from './index.module.scss';

const schema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, 'Name is required.')
    .max(100, 'Name must be at most 100 characters long.'),
  username: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters long.')
    .max(30, 'Username must be at most 30 characters long.')
    .regex(
      /^[a-zA-Z0-9._-]+$/,
      'Username may only contain letters, numbers, dots, underscores and hyphens.',
    ),
  phoneNumber: z.string().trim().max(20, 'Phone number must be at most 20 characters long.'),
});

interface AccountSettingsFormProps {
  user: User;
}

type PhotoAction = { type: 'upload'; file: File; previewUrl: string } | { type: 'remove' };

export const AccountSettingsForm = ({ user }: AccountSettingsFormProps) => {
  const { mutateAsync: updateProfile, isPending } = useUpdateProfile();
  const { mutateAsync: uploadPhoto, isPending: isUploadingPhoto } = useUpdateProfilePicture();
  const { mutateAsync: removePhoto, isPending: isRemovingPhoto } = useRemoveProfilePicture();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [photoAction, setPhotoAction] = useState<PhotoAction | null>(null);
  const { register, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: user.fullName,
      username: user.username,
      phoneNumber: user.phoneNumber ?? '',
    },
  });
  const { errors } = formState;

  useEffect(
    () => () => {
      if (photoAction?.type === 'upload') {
        URL.revokeObjectURL(photoAction.previewUrl);
      }
    },
    [photoAction],
  );

  const previewUrl =
    photoAction?.type === 'upload'
      ? photoAction.previewUrl
      : photoAction?.type === 'remove'
        ? null
        : user.profilePictureUrl;

  return (
    <div className={styles.layout}>
      <form
        className={styles.form}
        noValidate
        onSubmit={handleSubmit(async (values) => {
          if (photoAction?.type === 'upload') {
            try {
              await uploadPhoto(photoAction.file);
            } catch {
              return;
            }
            setPhotoAction(null);
          } else if (photoAction?.type === 'remove') {
            try {
              await removePhoto();
            } catch {
              return;
            }
            setPhotoAction(null);
          }

          try {
            await updateProfile(
              { ...values, phoneNumber: values.phoneNumber || null },
              {
                onError: (error) =>
                  showApiError(error, ['fullName', 'username', 'phoneNumber'], setError),
              },
            );
          } catch {
            // already surfaced through onError above
          }
        })}
      >
        <FormField label="Full name" error={errors.fullName?.message} {...register('fullName')} />
        <FormField label="Email" value={user.email} disabled readOnly />
        <FormField label="Username" error={errors.username?.message} {...register('username')} />
        <FormField
          label="Phone Number"
          error={errors.phoneNumber?.message}
          {...register('phoneNumber')}
        />
        {errors.root && (
          <p className={styles.error} role="alert">
            {errors.root.message}
          </p>
        )}
        <Button
          type="submit"
          isLoading={isPending || isUploadingPhoto || isRemovingPhoto}
          className={styles.submit}
        >
          Update Profile
        </Button>
      </form>
      <div className={styles.photo}>
        <p className={styles.photoLabel}>Your Profile Picture</p>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className={styles.fileInput}
          aria-label="Upload your photo"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) {
              setPhotoAction({ type: 'upload', file, previewUrl: URL.createObjectURL(file) });
            }
            event.target.value = '';
          }}
        />
        <button
          type="button"
          className={styles.photoBox}
          onClick={() => fileInputRef.current?.click()}
        >
          {previewUrl ? (
            <img src={previewUrl} alt="Your profile" className={styles.photoPreview} />
          ) : (
            <>
              <ImagePlusIcon aria-hidden="true" />
              <span>Upload your photo</span>
            </>
          )}
        </button>
        {previewUrl && (
          <Button variant="text" onClick={() => setPhotoAction({ type: 'remove' })}>
            Remove photo
          </Button>
        )}
        {(photoAction?.type === 'upload' || photoAction?.type === 'remove') && (
          <p className={styles.pendingNotice}>Click Update Profile to save this photo change.</p>
        )}
      </div>
    </div>
  );
};
