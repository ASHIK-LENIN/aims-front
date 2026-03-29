import React, { useState, useCallback, memo } from 'react';
import { PMFormData, SystemAppStatus, Page } from '../types';
import Modal from '../components/Modal';

interface PMChecklistPageProps {
  onNavigate: (page: Page) => void;
}

/* ─── Constants ─── */
const opts = (items: string[]) => items.map(v => ({ value: v, label: v }));

const EUC_LEADS = opts(['Ankush', 'Bonny', 'Kuberan']);
const YES_NO = opts(['Yes', 'No']);
const DC_STATUS = opts(['Plan Active & Working', 'Plan Active & Not Working', 'No Active Plan', 'Not Working', 'DC Not Available']);
const WIFI_STATUS = opts(['Enabled & Working', 'Disabled', 'Not Working', 'Unable to Turn Off']);
const ROUTER_AVAIL = opts(['Available', 'Not Available']);
const CABLING = opts(['Good Condition', 'Required Structured Cable']);
const RACK_HYGIENE = opts(['Clean Visible', 'Maintenance Required']);
const FAN_STATUS = opts(['Working', 'Not Working', 'Not Available']);
const UPS_BACKUP = opts(['30mins', '60mins', '120min', 'Sufficient', 'No Backup']);
const TAB_CONFIG = opts(['Already Configured', 'Configured Now', 'Tab Not Recieved']);
const IT_SCRAPS = opts(['Identified Scrap - Labelled', 'No Scrap Available']);
const RETURN_CHOICE = opts(['Returned to HO', 'Not Available in the Branch', 'Dispatched Now']);
const CONFIG = opts(['Already configured', 'Configured Now']);
const RUNTIME = opts(['Configured & Running', 'Configured Now']);
const INSTALL = opts(['Already installed', 'Installed Now']);
const AVAIL = opts(['Already available', 'Installed Now']);
const INSTALL_OR_NA = opts(['Already installed', 'Installed Now', 'Not Applicable']);

const BRANCHES = ['FDGL-MDS', 'FDGL-BLR', 'FDGL-HYD', 'FDGL-CHN', 'FDGL-PUN', 'FDGL-KOL'];

const today = new Date().toISOString().split('T')[0];

const initialSystem: SystemAppStatus = {
  hostname: '', ad_configuration: '', crowdstrike: '', zscaler: '', epc: '',
  forticlient_vpn: '', java_status: '', fincore_status: '', mine_status: '',
  orion_configuration: '', thunderbird: '', google_chrome: '', microsoft_edge: '',
  open_office: '', adobe_reader_xi: '', dvr_application: '', wpos_certificate: '',
  mantra_latest_driver: '', remarks: '',
};

const initialForm: PMFormData = {
  branch: '', visit_date: today, engineer_name: '', engineer_contact_no: '',
  engineer_email: '', euc_lead_name: '', dc_working_status: '', spare_anvin_router_availability: '',
  status_of_structured_cabling: '', rack_hygiene: '', rack_cooling_fan_status: '', ups_backup_time: '',
  raw_power_pn: '', raw_power_pe: '', raw_power_ne: '', ups_power_pn: '', ups_power_pe: '', ups_power_ne: '',
  ups_capacity: '', no_of_batteries: '', additional_remarks: '', bb1_status_isp_plan: '', bb2_status_isp: '',
  dc_status_isp: '', bb1_wifi_status: '', bb2_wifi_status: '', high_counter_count: '', low_counter_count: '',
  systems_in_high_counter: '', systems_in_low_counter: '', system_in_bm_cabin: '', printer_count: '',
  scanner_count: '', webcam_count: '', biometric_working_status: '', tab_working_config_status: '',
  merged_pc_disconnected: '', it_scraps_status: '', return_status_mfs100: '', return_status_firewall: '',
  return_status_datacard: '', ipv6_dns_disabled: '', system_app_statuses: [{ ...initialSystem }],
};

/* ─── Small UI Helpers ─── */
const FieldLabel = ({ children, required }: { children: React.ReactNode; required?: boolean }) => (
  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
    {children}{required && <span className="text-red-400 ml-0.5">*</span>}
  </label>
);

const inputClass = "w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all placeholder-gray-300";

const Input = memo(({ label, name, type = 'text', value, onChange, placeholder, required = true }: {
  label: string; name: string; type?: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string; required?: boolean;
}) => (
  <div>
    <FieldLabel required={required}>{label}</FieldLabel>
    <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder}
      className={inputClass} />
  </div>
));

const Select = memo(({ label, name, options, value, onChange, required = true }: {
  label: string; name: string; options: { value: string; label: string }[];
  value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; required?: boolean;
}) => (
  <div>
    <FieldLabel required={required}>{label}</FieldLabel>
    <select name={name} value={value} onChange={onChange} className={inputClass + ' cursor-pointer'}>
      <option value="">Select…</option>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
));

const Textarea = memo(({ label, name, value, onChange, required = true }: {
  label: string; name: string; value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; required?: boolean;
}) => (
  <div className="col-span-full">
    <FieldLabel required={required}>{label}</FieldLabel>
    <textarea name={name} value={value} onChange={onChange} rows={2}
      className={inputClass + ' resize-none'} />
  </div>
));

/* ─── Collapsible Section ─── */
const Section = ({ title, number, children, defaultOpen = false }: {
  title: string; number: string; children: React.ReactNode; defaultOpen?: boolean;
}) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-5">
      <button type="button" onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-gray-50 to-white hover:from-green-50 hover:to-emerald-50/30 transition-colors text-left">
        <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-green-600 text-white text-xs font-black flex items-center justify-center flex-shrink-0 shadow-sm">{number}</span>
        <span className="font-bold text-gray-800 flex-1">{title}</span>
        <svg className={`w-4 h-4 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && <div className="px-6 pb-6 pt-2">{children}</div>}
    </div>
  );
};

/* ─── System Unit Card ─── */
const SystemUnit = memo(({ item, index, onChange, onRemove }: {
  item: SystemAppStatus; index: number;
  onChange: (i: number, field: keyof SystemAppStatus, val: string) => void;
  onRemove: (i: number) => void;
}) => {
  const h = (field: keyof SystemAppStatus) => (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement>) =>
    onChange(index, field, e.target.value);

  return (
    <div className="border border-emerald-100 bg-emerald-50/20 rounded-2xl p-5 mb-4">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-emerald-100">
        <span className="text-sm font-black text-emerald-700 uppercase tracking-wider">System Unit #{index + 1}</span>
        <button type="button" onClick={() => onRemove(index)}
          className="text-xs font-bold text-red-500 hover:bg-red-50 border border-red-200 px-3 py-1.5 rounded-lg transition-colors">
          Remove
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <Input label="Host Name" name="hostname" value={item.hostname} placeholder="FDGL-DSK1"
          onChange={e => onChange(index, 'hostname', e.target.value)} />
        <Select label="AD Configuration" name="ad_configuration" options={CONFIG} value={item.ad_configuration} onChange={h('ad_configuration')} />
        <Select label="Crowdstrike" name="crowdstrike" options={RUNTIME} value={item.crowdstrike} onChange={h('crowdstrike')} />
        <Select label="Zscaler" name="zscaler" options={RUNTIME} value={item.zscaler} onChange={h('zscaler')} />
        <Select label="EPC Status" name="epc" options={RUNTIME} value={item.epc} onChange={h('epc')} />
        <Select label="Forticlient VPN" name="forticlient_vpn" options={RUNTIME} value={item.forticlient_vpn} onChange={h('forticlient_vpn')} />
        <Select label="Java 6" name="java_status" options={INSTALL} value={item.java_status} onChange={h('java_status')} />
        <Select label="Fincore" name="fincore_status" options={INSTALL} value={item.fincore_status} onChange={h('fincore_status')} />
        <Select label="MINE App" name="mine_status" options={INSTALL} value={item.mine_status} onChange={h('mine_status')} />
        <Select label="Orion (Edge)" name="orion_configuration" options={CONFIG} value={item.orion_configuration} onChange={h('orion_configuration')} />
        <Select label="Thunderbird" name="thunderbird" options={INSTALL_OR_NA} value={item.thunderbird} onChange={h('thunderbird')} />
        <Select label="Google Chrome" name="google_chrome" options={AVAIL} value={item.google_chrome} onChange={h('google_chrome')} />
        <Select label="MS Edge" name="microsoft_edge" options={AVAIL} value={item.microsoft_edge} onChange={h('microsoft_edge')} />
        <Select label="Open Office" name="open_office" options={AVAIL} value={item.open_office} onChange={h('open_office')} />
        <Select label="Adobe Reader XI" name="adobe_reader_xi" options={AVAIL} value={item.adobe_reader_xi} onChange={h('adobe_reader_xi')} />
        <Select label="iVMS Application" name="dvr_application" options={INSTALL_OR_NA} value={item.dvr_application} onChange={h('dvr_application')} />
        <Select label="WPOS Certificate" name="wpos_certificate" options={AVAIL} value={item.wpos_certificate} onChange={h('wpos_certificate')} />
        <Select label="Mantra Driver" name="mantra_latest_driver" options={INSTALL} value={item.mantra_latest_driver} onChange={h('mantra_latest_driver')} />
        <div className="col-span-full sm:col-span-2 lg:col-span-3 xl:col-span-4">
          <FieldLabel required>System Remarks</FieldLabel>
          <textarea value={item.remarks} onChange={e => onChange(index, 'remarks', e.target.value)}
            rows={2} className={inputClass + ' resize-none'} placeholder="Detailed system remarks..." />
        </div>
      </div>
    </div>
  );
});

/* ─── Main Component ─── */
const PMChecklistPage: React.FC<PMChecklistPageProps> = ({ onNavigate }) => {
  const [form, setForm] = useState<PMFormData>(initialForm);
  const [modalOpen, setModalOpen] = useState(false);
  const [submittedData, setSubmittedData] = useState<PMFormData | null>(null);

  const set = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }, []);

  const setSystem = useCallback((i: number, field: keyof SystemAppStatus, val: string) => {
    setForm(prev => {
      const updated = [...prev.system_app_statuses];
      updated[i] = { ...updated[i], [field]: val };
      return { ...prev, system_app_statuses: updated };
    });
  }, []);

  const addSystem = () => setForm(prev => ({
    ...prev, system_app_statuses: [...prev.system_app_statuses, { ...initialSystem }]
  }));

  const removeSystem = useCallback((i: number) => {
    setForm(prev => {
      if (prev.system_app_statuses.length === 1) return prev;
      return { ...prev, system_app_statuses: prev.system_app_statuses.filter((_, idx) => idx !== i) };
    });
  }, []);

  const validate = (): string | null => {
    const required: (keyof PMFormData)[] = [
      'branch', 'visit_date', 'engineer_name', 'engineer_contact_no', 'engineer_email',
      'euc_lead_name', 'dc_working_status', 'spare_anvin_router_availability',
      'status_of_structured_cabling', 'rack_hygiene', 'rack_cooling_fan_status',
      'ups_backup_time', 'raw_power_pn', 'raw_power_pe', 'raw_power_ne',
      'ups_power_pn', 'ups_power_pe', 'ups_power_ne', 'ups_capacity', 'no_of_batteries',
      'additional_remarks', 'bb1_status_isp_plan', 'bb2_status_isp', 'dc_status_isp',
      'bb1_wifi_status', 'bb2_wifi_status', 'system_in_bm_cabin', 'tab_working_config_status',
      'merged_pc_disconnected', 'it_scraps_status', 'return_status_mfs100',
      'return_status_firewall', 'return_status_datacard', 'ipv6_dns_disabled',
    ];
    for (const key of required) {
      if (!form[key]) return `Missing required field: ${key.replace(/_/g, ' ')}`;
    }
    for (let i = 0; i < form.system_app_statuses.length; i++) {
      const s = form.system_app_statuses[i];
      for (const [k, v] of Object.entries(s)) {
        if (!v) return `System ${i + 1}: missing ${k.replace(/_/g, ' ')}`;
      }
    }
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) { alert(err); return; }
    setSubmittedData(form);
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setForm(initialForm);
    onNavigate('dashboard');
  };

  const branchLabel = BRANCHES.find(b => b === form.branch) || form.branch;

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-30 shadow-sm">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
            <button onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-emerald-700 hover:bg-emerald-50 px-3 py-2 rounded-lg transition-all">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Dashboard
            </button>
            <div className="w-px h-5 bg-gray-200" />
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-md bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <span className="text-sm font-bold text-gray-800">PM Checklist</span>
            </div>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
          {/* Page Title */}
          <div className="mb-6">
            <h1 className="text-2xl font-black text-gray-900">Preventive Maintenance Checklist</h1>
            <p className="text-gray-500 text-sm mt-1">Fill all sections before submitting</p>
          </div>

          {/* Section 1 — Personnel */}
          <Section number="1" title="Activity & Personnel Details" defaultOpen>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
              <div>
                <FieldLabel required>Branch Code</FieldLabel>
                <select name="branch" value={form.branch} onChange={set} className={inputClass + ' cursor-pointer'}>
                  <option value="">Select branch…</option>
                  {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <Input label="Visit Date" name="visit_date" type="date" value={form.visit_date} onChange={set} />
              <Input label="Engineer Name" name="engineer_name" value={form.engineer_name} placeholder="Full Name" onChange={set} />
              <Input label="Contact No." name="engineer_contact_no" value={form.engineer_contact_no} placeholder="9876543210" onChange={set} />
              <Input label="Engineer Email" name="engineer_email" type="email" value={form.engineer_email} placeholder="engineer@example.com" onChange={set} />
              <Select label="EUC Lead Name" name="euc_lead_name" options={EUC_LEADS} value={form.euc_lead_name} onChange={set} />
            </div>
          </Section>

          {/* Section 2 — Power & Network */}
          <Section number="2" title="Power & Network Parameters">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2 mb-5">
              <Select label="Structured Cabling" name="status_of_structured_cabling" options={CABLING} value={form.status_of_structured_cabling} onChange={set} />
              <Select label="Rack Hygiene" name="rack_hygiene" options={RACK_HYGIENE} value={form.rack_hygiene} onChange={set} />
              <Select label="UPS Backup Time" name="ups_backup_time" options={UPS_BACKUP} value={form.ups_backup_time} onChange={set} />
              <Select label="Rack Cooling Fan" name="rack_cooling_fan_status" options={FAN_STATUS} value={form.rack_cooling_fan_status} onChange={set} />
            </div>

            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Voltage Readings (V)</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100 mb-5">
              {[
                { label: 'Raw P-N', name: 'raw_power_pn', ph: '220-240' },
                { label: 'Raw P-E', name: 'raw_power_pe', ph: '220-240' },
                { label: 'Raw N-E', name: 'raw_power_ne', ph: '1-5' },
                { label: 'UPS P-N', name: 'ups_power_pn', ph: '220-240' },
                { label: 'UPS P-E', name: 'ups_power_pe', ph: '220-240' },
                { label: 'UPS N-E', name: 'ups_power_ne', ph: '1-5' },
              ].map(f => (
                <Input key={f.name} label={f.label} name={f.name} type="number" placeholder={f.ph}
                  value={form[f.name as keyof PMFormData] as string} onChange={set} />
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="UPS Capacity (kVA)" name="ups_capacity" type="number" value={form.ups_capacity} onChange={set} />
              <Input label="No. of Batteries" name="no_of_batteries" type="number" value={form.no_of_batteries} onChange={set} />
              <Textarea label="Additional Remarks – Power" name="additional_remarks" value={form.additional_remarks} onChange={set} />
            </div>
          </Section>

          {/* Section 3 — Branch & Hardware */}
          <Section number="3" title="Branch Parameters & Hardware">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2 mb-5 pb-5 border-b border-gray-100">
              <Input label="BB1 ISP / Plan / Speed" name="bb1_status_isp_plan" placeholder="BSNL / Rs.599 / 100Mbps" value={form.bb1_status_isp_plan} onChange={set} />
              <Input label="BB2 ISP Provider" name="bb2_status_isp" placeholder="Airtel" value={form.bb2_status_isp} onChange={set} />
              <Input label="DC ISP Provider" name="dc_status_isp" placeholder="Jio" value={form.dc_status_isp} onChange={set} />
              <Select label="DC Working Status" name="dc_working_status" options={DC_STATUS} value={form.dc_working_status} onChange={set} />
              <Select label="BB1 WiFi Status" name="bb1_wifi_status" options={WIFI_STATUS} value={form.bb1_wifi_status} onChange={set} />
              <Select label="BB2 WiFi Status" name="bb2_wifi_status" options={WIFI_STATUS} value={form.bb2_wifi_status} onChange={set} />
              <Select label="Spare Anvin Router" name="spare_anvin_router_availability" options={ROUTER_AVAIL} value={form.spare_anvin_router_availability} onChange={set} />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-5">
              <Input label="High Counters" name="high_counter_count" type="number" value={form.high_counter_count} onChange={set} />
              <Input label="Low Counters" name="low_counter_count" type="number" value={form.low_counter_count} onChange={set} />
              <Input label="PCs in High Counter" name="systems_in_high_counter" type="number" value={form.systems_in_high_counter} onChange={set} />
              <Input label="PCs in Low Counter" name="systems_in_low_counter" type="number" value={form.systems_in_low_counter} onChange={set} />
              <Select label="PC in BM Cabin" name="system_in_bm_cabin" options={YES_NO} value={form.system_in_bm_cabin} onChange={set} />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100 mb-5">
              <Input label="Printers (Use + Stock)" name="printer_count" type="number" value={form.printer_count} onChange={set} />
              <Input label="Scanners (Use + Stock)" name="scanner_count" type="number" value={form.scanner_count} onChange={set} />
              <Input label="Working Biometric" name="biometric_working_status" type="number" value={form.biometric_working_status} onChange={set} />
              <Input label="Working Webcam" name="webcam_count" type="number" value={form.webcam_count} onChange={set} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Select label="TAB Config Status" name="tab_working_config_status" options={TAB_CONFIG} value={form.tab_working_config_status} onChange={set} />
              <Select label="Merged PC Disconnected" name="merged_pc_disconnected" options={YES_NO} value={form.merged_pc_disconnected} onChange={set} />
              <Select label="IT Scraps Status" name="it_scraps_status" options={IT_SCRAPS} value={form.it_scraps_status} onChange={set} />
              <Select label="Return Status – MFS100 Biometric" name="return_status_mfs100" options={RETURN_CHOICE} value={form.return_status_mfs100} onChange={set} />
              <Select label="Return Status – FG40C Firewall" name="return_status_firewall" options={RETURN_CHOICE} value={form.return_status_firewall} onChange={set} />
              <Select label="Return Status – Muthoot Data Card" name="return_status_datacard" options={RETURN_CHOICE} value={form.return_status_datacard} onChange={set} />
              <Textarea label="Additional Remarks – Network" name="ipv6_dns_disabled" value={form.ipv6_dns_disabled} onChange={set} />
            </div>
          </Section>

          {/* Section 4 — Systems */}
          <Section number="4" title={`System Application Status — ${form.system_app_statuses.length} Record(s)`}>
            <div className="mt-2">
              {form.system_app_statuses.map((sys, i) => (
                <SystemUnit key={i} item={sys} index={i} onChange={setSystem} onRemove={removeSystem} />
              ))}
              <button type="button" onClick={addSystem}
                className="w-full py-5 border-2 border-dashed border-emerald-200 rounded-2xl text-emerald-500 font-bold hover:bg-emerald-50 hover:border-emerald-300 transition-all text-sm uppercase tracking-wider">
                + Add System Unit
              </button>
            </div>
          </Section>

          {/* Submit */}
          <div className="sticky bottom-4 pt-4">
            <button type="submit"
              className="w-full py-4 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 text-white font-black text-lg rounded-2xl shadow-xl shadow-emerald-200 hover:shadow-emerald-300 hover:-translate-y-0.5 transition-all duration-200 uppercase tracking-tight">
              Preview & Submit Report
            </button>
          </div>
        </form>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={handleModalClose}
        success={true}
        branchCode={submittedData?.branch || ''}
        engineerName={submittedData?.engineer_name || ''}
        visitDate={submittedData?.visit_date || ''}
        systemCount={submittedData?.system_app_statuses.length || 0}
      />
    </>
  );
};

export default PMChecklistPage;
