import { Typography, useTheme } from '@mui/material';

const Logo = () => {
  const theme = useTheme();

  return (
    <Typography fontWeight="700" fontSize="1.7rem">
      CINI<span style={{ color: theme.palette.primary.main }}>VERSE</span>
    </Typography>
  );
};

export default Logo;