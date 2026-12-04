'use client';
import { setItem } from '@/app/api/utils/localStorage';

export default function SaveId({ val }) {
  setItem('id', val);
}
