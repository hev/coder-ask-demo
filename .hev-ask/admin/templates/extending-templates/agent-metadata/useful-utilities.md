---
id: "admin/templates/extending-templates/agent-metadata#useful-utilities"
title: "Agent Metadata"
heading: "Useful utilities"
group: "Administration"
order: 416
url: "/docs/admin/templates/extending-templates/agent-metadata#useful-utilities"
anchor: "useful-utilities"
terms: ["useful","utilities","suggests","common","linux","surfacing","host","information","through","agent","metadata","comparing","vmstat","more","easily","parsed","often","preinstalled","dstat","16009","total","free","4624","10890","buff","cache","swap","11021","avail","procs","memory","system","swpd","19580","4781680","12133692","217646944","usage","paging","read"]
hash: "a317ffbc801de236bb4df4af5edf44426ac70f8e52e4b21a16771c0f745297db"
mode: "agent-primary"
facts: [{"kind":"code","literal":"%Cpu(s): 65.8 us,  4.4 sy,  0.0 ni, 29.3 id,  0.3 wa,  0.0 hi,  0.2 si,  0.0 st\nMiB Mem :  16009.0 total,    493.7 free,   4624.8 used,  10890.5 buff/cache\nMiB Swap:      0.0 total,      0.0 free,      0.0 used.  11021.3 avail Mem","chunkId":"admin/templates/extending-templates/agent-metadata#useful-utilities"},{"kind":"code","literal":"procs -----------memory---------- ---swap-- -----io---- -system-- ------cpu-----\nr  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st\n0  0  19580 4781680 12133692 217646944    0    2     4    32    1    0  1  1 98  0  0","chunkId":"admin/templates/extending-templates/agent-metadata#useful-utilities"},{"kind":"code","literal":"--total-cpu-usage-- -dsk/total- -net/total- ---paging-- ---system--\nusr sys idl wai stl| read  writ| recv  send|  in   out | int   csw\n1   1  98   0   0|3422k   25M|   0     0 | 153k  904k| 123k  174k","chunkId":"admin/templates/extending-templates/agent-metadata#useful-utilities"},{"kind":"code","literal":"top","chunkId":"admin/templates/extending-templates/agent-metadata#useful-utilities"},{"kind":"code","literal":"vmstat","chunkId":"admin/templates/extending-templates/agent-metadata#useful-utilities"},{"kind":"code","literal":"dstat","chunkId":"admin/templates/extending-templates/agent-metadata#useful-utilities"},{"kind":"code","literal":"dstat 1 1","chunkId":"admin/templates/extending-templates/agent-metadata#useful-utilities"},{"kind":"value","literal":"manpages.ubuntu.com","chunkId":"admin/templates/extending-templates/agent-metadata#useful-utilities"},{"kind":"value","literal":"top.1.html","chunkId":"admin/templates/extending-templates/agent-metadata#useful-utilities"},{"kind":"value","literal":"vmstat.8.html","chunkId":"admin/templates/extending-templates/agent-metadata#useful-utilities"},{"kind":"value","literal":"dstat.1.html","chunkId":"admin/templates/extending-templates/agent-metadata#useful-utilities"}]
sources: [{"chunkId":"admin/templates/extending-templates/agent-metadata#useful-utilities","url":"/docs/admin/templates/extending-templates/agent-metadata#useful-utilities","anchor":"useful-utilities"}]
---

Suggests common Linux utilities for surfacing host information through agent metadata, comparing top, vmstat, and the more easily parsed but often not preinstalled dstat.
