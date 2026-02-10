'use client';

import { useRef, useState, useEffect } from 'react';
import { useProfileStore } from '@/stores/profile-store';
import { useUIStore } from '@/stores/ui-store';
import { api } from '@/lib/api';

interface NameBioProps {
  username: string;
}

export function NameBio({ username }: NameBioProps) {
  const name = useProfileStore((s) => s.name);
  const bio = useProfileStore((s) => s.bio);
  const setName = useProfileStore((s) => s.setName);
  const setBio = useProfileStore((s) => s.setBio);
  const isSameUser = useUIStore((s) => s.isSameUser);

  const nameRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const [isNamePlaceholder, setIsNamePlaceholder] = useState(!name);
  const [isBioPlaceholder, setIsBioPlaceholder] = useState(!bio);

  useEffect(() => {
    setIsNamePlaceholder(!name);
    setIsBioPlaceholder(!bio);
  }, [name, bio]);

  const updateField = async (field: string, value: string) => {
    try {
      await api.put(`/profile/${field}/${username}`, { [field]: value });
    } catch {
      // Non-critical
    }
  };

  const handleNameBlur = () => {
    const newName = nameRef.current?.innerText.trim() ?? '';
    if (!newName) setIsNamePlaceholder(true);
    setName(newName);
    updateField('displayname', newName);
  };

  const handleBioBlur = () => {
    const newBio = bioRef.current?.innerText.trim() ?? '';
    if (!newBio) setIsBioPlaceholder(true);
    setBio(newBio);
    updateField('bio', newBio);
  };

  return (
    <div>
      {isSameUser ? (
        <div
          onFocus={() => setIsNamePlaceholder(false)}
          onBlur={handleNameBlur}
          ref={nameRef}
          contentEditable
          suppressContentEditableWarning
          className="relative tracking-[-2px] text-[32px] xl:text-[44px] font-bold focus:outline-none leading-[120%] text-[#565656] dark:text-white"
        >
          {isNamePlaceholder ? 'Your Name' : name}
        </div>
      ) : (
        <div
          className={`relative tracking-[-2px] text-[32px] xl:text-[44px] font-bold leading-[120%] text-[#565656] dark:text-white ${
            !name && 'hidden'
          }`}
        >
          {name || 'Your Name'}
        </div>
      )}

      {isSameUser ? (
        <div
          onFocus={() => setIsBioPlaceholder(false)}
          onBlur={handleBioBlur}
          ref={bioRef}
          contentEditable
          suppressContentEditableWarning
          className="mt-3 xl:text-xl focus:outline-none relative text-[#565656] dark:text-white"
        >
          {isBioPlaceholder ? 'Your Bio' : bio}
        </div>
      ) : (
        <div
          className={`mt-3 xl:text-xl text-[#565656] dark:text-white ${
            !bio && 'hidden'
          }`}
        >
          {bio || 'Your Bio'}
        </div>
      )}
    </div>
  );
}
