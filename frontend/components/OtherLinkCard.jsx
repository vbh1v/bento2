import React, { useState } from 'react';
import ResizingContainer from './ResizingContainer';
import Image from 'next/image';
import Link from 'next/link';
import LinkLogo from '@/assets/link.svg';
import { axiosWithToken } from '@/utils/axiosjwt';
import { useDispatch, useSelector } from 'react-redux';
import { profileActions } from '@/store/profile-slice';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const OtherLinkCard = ({ item, USERNAME }) => {
  const dispatch = useDispatch();
  const { isSameUser } = useSelector((state) => state.ui);
  const [width, setWidth] = useState(item.width);
  const [height, setHeight] = useState(item.height);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(item.userName || item.baseUrl);
  const [editUrl, setEditUrl] = useState(item.link || '');

  const handleResize = async (width, height) => {
    try {
      const res = await axiosWithToken.put(
        `${API_URL}/profile/resize/${USERNAME}/${item.id}/${width}/${height}`
      );

      console.log(res.data.message);
    } catch (error) {
      console.log('error', error.message);
    }
    setWidth(width);
    setHeight(height);
  };

  const handleSave = async () => {
    setIsEditing(false);
    const updatedUrl = editUrl.trim();
    let hostname = item.hostname;
    try {
      hostname = new URL(updatedUrl).hostname;
    } catch (e) {
      // keep existing hostname if URL is invalid
    }

    const updatedItem = {
      ...item,
      userName: editTitle,
      link: updatedUrl,
      hostname,
    };

    dispatch(profileActions.updateItem(updatedItem));
    try {
      await axiosWithToken.put(`${API_URL}/profile/${USERNAME}`, updatedItem);
    } catch (error) {
      console.log('error', error);
    }
  };

  const cardContent = (
    <div className="w-full h-full p-4">
      <div className="px-2 pt-2">
        <div className="h-10 w-10 p-2 rounded-md flex items-center justify-center border dark:border-gray-600 shadow-sm">
          <Image
            src={item.logo || LinkLogo}
            width={44}
            height={44}
            alt="logo"
            className="rounded-lg"
          />
        </div>
      </div>
      {isEditing ? (
        <div className="px-2 mt-1">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            placeholder="Title"
            className="font-bold w-full bg-transparent border-b dark:border-gray-600 focus:outline-none py-1 text-[0.875rem] leading-[1.2rem] dark:text-white"
            autoFocus
          />
          <input
            type="text"
            value={editUrl}
            onChange={(e) => setEditUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            onBlur={handleSave}
            placeholder="https://..."
            className="w-full bg-transparent border-b dark:border-gray-600 focus:outline-none py-1 text-[0.75rem] text-gray-500 dark:text-gray-400 leading-4 mt-1"
          />
        </div>
      ) : (
        <>
          <div>
            <div className="mt-1 font-bold p-2 w-full rounded-lg py-1 text-[0.875rem] leading-[1.2rem] max-h-[calc(100%-6rem)] line-clamp-2 dark:text-white">
              {item.userName || item.baseUrl}
            </div>
          </div>
          <p className="text-[0.75rem] text-gray-500 dark:text-gray-400 line-clamp-2 px-2 leading-4">
            {item.hostname}
          </p>
        </>
      )}
    </div>
  );

  return (
    <ResizingContainer
      USERNAME={USERNAME}
      width={width}
      item={item}
      handleResize={handleResize}
      height={height}>
      {isSameUser ? (
        <div
          onClick={() => {
            if (!isEditing) setIsEditing(true);
          }}
          className="cursor-pointer w-full h-full">
          {cardContent}
        </div>
      ) : (
        <Link href={item.link || '#'} target="_blank">
          {cardContent}
        </Link>
      )}
    </ResizingContainer>
  );
};

export default OtherLinkCard;
