#!/bin/sh
python3 -c '
import importlib.util
spec=importlib.util.spec_from_file_location("wt","/opt/Gaia/runtime/willis_tend.py")
m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
ips=[ip for lab,ip in m.KNOWN.items() if lab!="golgiSydney"]
m.share_mail(ips)
print("SHARED", len(ips))
'
ss -lnt | grep -E ':(25|465|587|2525) ' || true
systemctl is-active gaia-neutrino-smtp
