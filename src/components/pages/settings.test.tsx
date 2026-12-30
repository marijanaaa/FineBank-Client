import { screen } from '@testing-library/react';
import { fakeApi } from '@/test/fakeApi';
import { renderApp } from '@/test/renderApp';

describe('Settings', () => {
  it('shows the current profile in the Account tab', async () => {
    renderApp('/settings');

    expect(await screen.findByDisplayValue('Ana Test')).toBeVisible();
    expect(screen.getByDisplayValue('ana@example.com')).toBeVisible();
    expect(screen.getByDisplayValue('ana.test')).toBeVisible();
  });

  it('saves profile changes', async () => {
    const { user } = renderApp('/settings');
    const fullName = await screen.findByDisplayValue('Ana Test');

    await user.clear(fullName);
    await user.type(fullName, 'Ana Updated');
    await user.click(screen.getByRole('button', { name: 'Update Profile' }));

    expect(await screen.findByText('Your profile is saved.')).toBeVisible();
    expect(fakeApi.state.user.fullName).toBe('Ana Updated');
  });

  it('shows a conflict error when the username is already taken', async () => {
    const { user } = renderApp('/settings');
    const username = await screen.findByDisplayValue('ana.test');

    await user.clear(username);
    await user.type(username, 'taken');
    await user.click(screen.getByRole('button', { name: 'Update Profile' }));

    expect(await screen.findByText('This username is already taken.')).toBeVisible();
  });

  it('changes the password from the Security tab', async () => {
    const { user } = renderApp('/settings');

    await user.click(await screen.findByRole('button', { name: 'Security' }));
    await user.type(screen.getByLabelText('Old Password'), 'old-password-123');
    await user.type(screen.getByLabelText('New Password'), 'a-brand-new-password');
    await user.type(screen.getByLabelText('Retype Password'), 'a-brand-new-password');
    await user.click(screen.getByRole('button', { name: 'Update Password' }));

    expect(await screen.findByText('Your password is updated.')).toBeVisible();
  });

  it('shows an error when the old password is wrong', async () => {
    const { user } = renderApp('/settings');

    await user.click(await screen.findByRole('button', { name: 'Security' }));
    await user.type(screen.getByLabelText('Old Password'), 'wrong-password');
    await user.type(screen.getByLabelText('New Password'), 'a-brand-new-password');
    await user.type(screen.getByLabelText('Retype Password'), 'a-brand-new-password');
    await user.click(screen.getByRole('button', { name: 'Update Password' }));

    expect(await screen.findByText('The current password is incorrect.')).toBeVisible();
  });

  it('shows a validation error when the retyped password does not match', async () => {
    const { user } = renderApp('/settings');

    await user.click(await screen.findByRole('button', { name: 'Security' }));
    await user.type(screen.getByLabelText('Old Password'), 'old-password-123');
    await user.type(screen.getByLabelText('New Password'), 'a-brand-new-password');
    await user.type(screen.getByLabelText('Retype Password'), 'something-else');
    await user.click(screen.getByRole('button', { name: 'Update Password' }));

    expect(await screen.findByText('Passwords do not match.')).toBeVisible();
  });

  it('stages a photo change and only applies it once Update Profile is clicked', async () => {
    const { user, container } = renderApp('/settings');
    await screen.findByDisplayValue('Ana Test');
    expect(container.querySelector('aside img')).not.toBeInTheDocument();

    // jsdom cannot read a File's bytes through MSW's fetch interceptor or through
    // URL.createObjectURL, so both are stubbed here; everything else (the component,
    // the hook, the cache update) runs for real.
    vi.stubGlobal('URL', {
      ...URL,
      createObjectURL: vi.fn(() => 'blob:fake-preview'),
      revokeObjectURL: vi.fn(),
    });
    const updatedUser = {
      ...fakeApi.state.user,
      profilePictureUrl: 'data:image/png;base64,ZmFrZQ==',
    };
    const fetchSpy = vi
      .spyOn(window, 'fetch')
      .mockResolvedValueOnce(new Response(JSON.stringify(updatedUser), { status: 200 }));

    const file = new File(['fake'], 'photo.png', { type: 'image/png' });
    await user.upload(screen.getByLabelText('Upload your photo'), file);

    const preview = (await screen.findByAltText('Your profile')) as HTMLImageElement;
    expect(preview.src).toBe('blob:fake-preview');
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(container.querySelector('aside img')).not.toBeInTheDocument();
    expect(screen.getByText('Click Update Profile to save this photo change.')).toBeVisible();

    await user.click(screen.getByRole('button', { name: 'Update Profile' }));

    expect(await screen.findByText('Your profile photo is saved.')).toBeVisible();
    expect(fetchSpy).toHaveBeenCalledWith(
      '/api/users/me/picture',
      expect.objectContaining({ method: 'PUT' }),
    );
    const photo = (await screen.findByAltText('Your profile')) as HTMLImageElement;
    expect(photo.src).toContain('data:image/png;base64');
    const sidebarPhoto = container.querySelector('aside img') as HTMLImageElement;
    expect(sidebarPhoto.src).toContain('data:image/png;base64');
    fetchSpy.mockRestore();
    vi.unstubAllGlobals();

    await user.click(screen.getByRole('button', { name: 'Remove photo' }));

    expect(screen.getByText('Click Update Profile to save this photo change.')).toBeVisible();
    expect(container.querySelector('aside img')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Update Profile' }));

    expect(await screen.findByText('Your profile is saved.')).toBeVisible();
    expect(screen.queryByAltText('Your profile')).not.toBeInTheDocument();
    expect(container.querySelector('aside img')).not.toBeInTheDocument();
  });
});
