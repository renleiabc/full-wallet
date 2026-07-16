import { handleSecondsAgoUTC } from '@/plugins/day';
import { Tooltip, Typography } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
const handleCountTime = (countTime: string | number, str: string) => {
  if (Number(countTime) <= 60) {
    return `${Math.floor(Number(countTime))} ${str}`;
  } else {
    return String(countTime);
  }
};
const CountDown = ({ initTime }: { initTime: number }) => {
  const { t } = useTranslation();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [time, setTime] = useState('');
  const [utcTime, setUtcTime] = useState('');
  useEffect(() => {
    const handleChangeTime = () => {
      const diff = handleCountTime(handleSecondsAgoUTC(initTime), t('nav.time'));
      // console.log('🚀 ~ file: CountDown.tsx:20 ~ handleChangeTime ~ diff:', diff);
      const utcDiff = handleCountTime(handleSecondsAgoUTC(initTime), t('nav.time'));
      setTime(diff);
      setUtcTime(utcDiff);
      timerRef.current = setTimeout(() => {
        handleChangeTime();
      }, 1000);
    };
    handleChangeTime();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [initTime, t]);
  return (
    <Tooltip title={utcTime} placement="bottom">
      <Typography variant="body2" sx={{ cursor: 'pointer' }}>
        {time}
      </Typography>
    </Tooltip>
  );
};

export default CountDown;
