export interface User {
  name: string;
  empId: string;
}

export interface AuthContextType {
  user: User | null;
  login: (empId: string, password: string) => boolean;
  logout: () => void;
}

export interface SystemAppStatus {
  hostname: string;
  ad_configuration: string;
  crowdstrike: string;
  zscaler: string;
  epc: string;
  forticlient_vpn: string;
  java_status: string;
  fincore_status: string;
  mine_status: string;
  orion_configuration: string;
  thunderbird: string;
  google_chrome: string;
  microsoft_edge: string;
  open_office: string;
  adobe_reader_xi: string;
  dvr_application: string;
  wpos_certificate: string;
  mantra_latest_driver: string;
  remarks: string;
}

export interface PMFormData {
  branch: string;
  visit_date: string;
  engineer_name: string;
  engineer_contact_no: string;
  engineer_email: string;
  euc_lead_name: string;
  dc_working_status: string;
  spare_anvin_router_availability: string;
  status_of_structured_cabling: string;
  rack_hygiene: string;
  rack_cooling_fan_status: string;
  ups_backup_time: string;
  raw_power_pn: string;
  raw_power_pe: string;
  raw_power_ne: string;
  ups_power_pn: string;
  ups_power_pe: string;
  ups_power_ne: string;
  ups_capacity: string;
  no_of_batteries: string;
  additional_remarks: string;
  bb1_status_isp_plan: string;
  bb2_status_isp: string;
  dc_status_isp: string;
  bb1_wifi_status: string;
  bb2_wifi_status: string;
  high_counter_count: string;
  low_counter_count: string;
  systems_in_high_counter: string;
  systems_in_low_counter: string;
  system_in_bm_cabin: string;
  printer_count: string;
  scanner_count: string;
  webcam_count: string;
  biometric_working_status: string;
  tab_working_config_status: string;
  merged_pc_disconnected: string;
  it_scraps_status: string;
  return_status_mfs100: string;
  return_status_firewall: string;
  return_status_datacard: string;
  ipv6_dns_disabled: string;
  system_app_statuses: SystemAppStatus[];
}

export type Page = 'login' | 'dashboard' | 'pm-checklist';
