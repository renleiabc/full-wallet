import CountDown from '@/components/drawer/CountDown';
import SkeletonBox from '@/components/loading/SkeletonBox';
import { HistoryItem, HistoryList, HistoryParams } from '@/dataType';
import { handleTokenHistory } from '@/plugins/request/api';
import util from '@/plugins/util';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ClearIcon from '@mui/icons-material/Clear';
import DoneIcon from '@mui/icons-material/Done';
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip,
  Typography
} from '@mui/material';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const limit = 10;
const TokenHistory = ({ multiId = 0, tokenId = 0 }: { multiId?: number; tokenId?: number }) => {
  const { t } = useTranslation();
  const current = util.getCache('current');
  console.log('🚀 ~ file: TokenHistory.tsx:26 ~ TokenHistory ~ current:', current);
  const [recordList, setRecordList] = useState<HistoryList | null>(null);
  const [rowsPerPage, setRowsPerPage] = useState(limit);
  const [page, setPage] = useState(0);
  const historyParams = useMemo(() => {
    const params: HistoryParams = {
      walletId: current.walletId as string,
      page: page + 1,
      limit: rowsPerPage
    };
    if (multiId) {
      params.multiId = multiId;
    }
    if (tokenId) {
      params.tokenId = tokenId;
    }
    return params;
  }, [current.walletId, multiId, page, rowsPerPage, tokenId]);
  const handleGetTokenHistory = useCallback(async () => {
    const res = await handleTokenHistory(historyParams);
    console.log('🚀 ~ file: TokenHistory.tsx:28 ~ handleGetTokenHistory ~ res:', res);
    if (res && res.list) {
      setRecordList(res);
    } else {
      setRecordList({
        total: 0,
        page: 1,
        limit: rowsPerPage,
        list: []
      });
    }
  }, [historyParams, rowsPerPage]);
  useEffect(() => {
    handleGetTokenHistory();
  }, [handleGetTokenHistory]);
  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.value);
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const handleChangePage = async (_event: unknown, newPage: number) => {
    setPage(newPage);
  };
  return (
    <Box mt={5}>
      {recordList ? (
        <>
          <TableContainer sx={{ maxHeight: 500, minHeight: 300 }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  <TableCell align="center" width={60}></TableCell>
                  <TableCell align="center">{t('assets.time')}</TableCell>
                  <TableCell align="center">{t('assets.count')}</TableCell>
                  <TableCell align="center">{t('assets.source')}</TableCell>
                  <TableCell align="center" colSpan={2}>
                    hash
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {recordList.list.length ? (
                  recordList.list.map((item: HistoryItem) => {
                    return (
                      <TableRow sx={{ '& > *': { borderBottom: 'unset' } }} key={item.id}>
                        <TableCell align="center">
                          {item.status === 'success' ? (
                            <Tooltip title={t('assets.success')} sx={{ cursor: 'pointer' }}>
                              <DoneIcon color="success" />
                            </Tooltip>
                          ) : item.status === 'error' ? (
                            <Tooltip title={t('assets.fail')} sx={{ cursor: 'pointer' }}>
                              <ClearIcon color="error" />
                            </Tooltip>
                          ) : (
                            <Tooltip title={t('assets.padding')} sx={{ cursor: 'pointer' }}>
                              <AccessTimeIcon color="info" />
                            </Tooltip>
                          )}
                        </TableCell>
                        <TableCell align="center">
                          <CountDown initTime={item.timestamp}></CountDown>
                        </TableCell>
                        <TableCell align="center">
                          {item.direction === 2 ? (
                            <Typography variant="body2" component="span" color={(theme) => theme.palette.success.light}>
                              - {item.amount}&ensp;
                              {item.tokenSymbol}
                            </Typography>
                          ) : item.direction === 1 ? (
                            <Typography variant="body2" component="span" color={(theme) => theme.palette.error.light}>
                              + {item.amount}&ensp;
                              {item.tokenSymbol}
                            </Typography>
                          ) : (
                            <Typography variant="body2" component="span" ml={0.5}>
                              {item.amount}&ensp;
                              {item.tokenSymbol}
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell align="center">{item.chainName}</TableCell>
                        <TableCell align="center" sx={{ maxWidth: 150 }}>
                          <Tooltip title={item.txHash} placement="bottom">
                            <Typography
                              variant="body2"
                              sx={{
                                display: 'block',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                cursor: 'pointer'
                              }}>
                              {item.txHash}
                            </Typography>
                          </Tooltip>
                        </TableCell>
                        <TableCell align="center">
                          <Button component={Link} to={item.scan} target="_blank">
                            {t('assets.go')}
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
                    <TableCell align="center" colSpan={6}>
                      <Typography variant="body1">{t('login.no')}</Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          {recordList.total ? (
            <TablePagination
              rowsPerPageOptions={[limit, 25, 100]}
              component="div"
              count={recordList.total}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{
                '& .MuiButtonBase-root.Mui-disabled': {
                  color: (theme) => theme.palette.surfaceContainerHigh.main
                }
              }}
            />
          ) : (
            ''
          )}
        </>
      ) : (
        <SkeletonBox num={3}></SkeletonBox>
      )}
    </Box>
  );
};

export default TokenHistory;
