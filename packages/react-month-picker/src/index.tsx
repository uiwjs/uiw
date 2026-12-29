import React, { useEffect, useMemo, useState } from 'react';
import Input, { InputProps } from '@uiw/react-input';
import Popover, { PopoverProps } from '@uiw/react-popover';
import { IProps } from '@uiw/utils';
import Button from '@uiw/react-button';
import formatter from '@uiw/formatter';
import { DatePickerMonth, DatePickerYear, DatePickerCaption, DatePickerCaptionProps } from '@uiw/react-date-picker';
import './style/index.less';

export interface MonthPickerProps extends IProps, Omit<InputProps, 'value' | 'onChange'> {
  popoverProps?: PopoverProps;
  pickerCaptionProps?: DatePickerCaptionProps;
  value?: Date | string;
  format?: string;
  monthLabel?: string[];
  allowClear?: boolean;
  onChange?: (date?: Date, formatDate?: string) => void;
}

/** Sets the month or year of a copy. A day that the month does not have becomes its last one. */
function changeDate(date: Date, type: 'setMonth' | 'setFullYear', value: number) {
  const result = new Date(date);
  result[type](value);
  if (result.getDate() !== date.getDate()) {
    result.setDate(0);
  }
  return result;
}

const MONTH_LABEL = [
  '一月',
  '二月',
  '三月',
  '四月',
  '五月',
  '六月',
  '七月',
  '八月',
  '九月',
  '十月',
  '十一月',
  '十二月',
];

/** The month of the value, or undefined when it is not known. */
function getPanelDate(value: MonthPickerProps['value']) {
  if (typeof value !== 'string') return value && new Date(value);
  const [, year, month] = /^(\d{4})\D+(\d{1,2})(?!\d)/.exec(value) || [];
  return year ? new Date(Number(year), Number(month) - 1) : undefined;
}

export default function MonthPicker(props: MonthPickerProps) {
  const {
    prefixCls = 'w-monthpicker',
    format = 'YYYY/MM',
    onChange = () => {},
    className,
    popoverProps,
    pickerCaptionProps = {},
    allowClear = true,
    monthLabel = MONTH_LABEL,
    ...inputProps
  } = props;

  const [isOpen, setIsOpen] = useState(false);
  const disabled = inputProps.disabled;
  const [panelDate, setPanelDate] = useState(() => getPanelDate(props.value) || new Date());
  const [type, setType] = useState('month');
  const [date, setDate] = useState(props.value);

  useEffect(() => {
    setDate(props.value);
    setPanelDate((current) => getPanelDate(props.value) || current);
  }, [props.value]);
  useEffect(() => {
    if (disabled) setIsOpen(false);
  }, [disabled]);

  inputProps.value = useMemo(
    () => (typeof date === 'string' ? date : date ? formatter(format, date) : ''),
    [format, date],
  );

  if (allowClear && !disabled && inputProps.value) {
    inputProps.addonAfter = (
      <Button
        className={`${prefixCls}-close-btn`}
        icon="close"
        onClick={() => {
          setDate('');
          onChange && onChange();
        }}
        size={inputProps.size}
        basic
        type="light"
      />
    );
  }

  function handleSelectedDate(type: 'setMonth' | 'setFullYear', num: number, paging?: boolean) {
    if (disabled) return;
    const curPanelDate = changeDate(panelDate, type, num);
    if (!paging) {
      setType('month');
    }
    const curDate = formatter(format, new Date(curPanelDate));
    setDate(curDate);
    setPanelDate(curPanelDate);
    onChange && onChange(curPanelDate, curDate);
    if (type === 'setMonth') {
      setIsOpen(false);
    }
  }

  return (
    <Popover
      trigger="focus"
      placement="bottomLeft"
      autoAdjustOverflow
      {...popoverProps}
      disabled={disabled || popoverProps?.disabled}
      isOpen={!disabled && (popoverProps?.isOpen ?? isOpen)}
      onVisibleChange={(open) => setIsOpen(open)}
      content={
        <div className={`${prefixCls}-popover`}>
          <DatePickerCaption
            panelDate={panelDate}
            monthLabel={monthLabel}
            {...pickerCaptionProps}
            onSelected={(captionType) => {
              if (/^(month|year)$/.test(captionType as string)) {
                setType(captionType);
              } else {
                const year = new Date(panelDate).getFullYear();
                const curPanelDate = changeDate(panelDate, 'setFullYear', captionType === 'next' ? year + 1 : year - 1);
                setPanelDate(curPanelDate);
              }
            }}
          />
          {type === 'month' && (
            <DatePickerMonth
              panelDate={panelDate}
              monthLabel={monthLabel}
              onSelected={(month, paging) => handleSelectedDate('setMonth', month, paging)}
            />
          )}
          {type === 'year' && (
            <DatePickerYear
              panelDate={panelDate}
              onSelected={(year, paging) => handleSelectedDate('setFullYear', year, paging)}
            />
          )}
        </div>
      }
    >
      <Input
        placeholder="请输入日期"
        readOnly
        {...(inputProps as any)}
        className={[prefixCls, className].filter(Boolean).join(' ').trim()}
      />
    </Popover>
  );
}
