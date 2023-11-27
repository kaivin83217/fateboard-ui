<!--
 Author: YangWuLong
 Date: 2023.4
 算法日志 调度日志
 -->
<template>
  <div :class="{ 'log-expanded': expandAll }" class="log-wrapper" style="background-color: #f5f5f5;height: 100%;">
    <!-- main tab -->
    <!-- <div class="flex flex-row flex-center flex-start" style="background-color: #f5f5f5;height: 34px;">
      <div class="log-type flex flex-row" style="">
        <span v-for="(value, key) in mainTabs" :key="key" :class="{ 'type-name-active': currentMainTab === key }"
          class="type-name" style="margin-right: 10px;" @click="changeMainTab(key)">
          {{ key | capitalize }}
        </span>
      </div>
      <el-select v-if="instanceSelection.length > 1" v-model="currentInstanceId" :size="'mini'">
        <el-option v-for="item in instanceSelection" :key="item.value" :label="item.label" :value="item.value" />
      </el-select>
    </div>

    sub tab
    <section class="log-section flex flex-col">
      <div class="flex flex-row flex-start" style="background-color: #fafafc;">
        <div v-for="(item, key) in mainTabs[currentMainTab].tabs" :key="key"
          :class="{ 'tip-choose-active': currentLogType === key }" class="tip-choose flex flex-row"
          @click="changeSubTab(key)">
          <span class="tip-content">{{ item }}{{ counts[key] > 0 ? counts[key] : '' }}</span>
          <span v-if="counts[key] > 0" :class="item" class="tip-count">{{
            counts[key]
          }}</span>
        </div>
      </div>
      <div class="log-containers">
        <log v-for="type in LOG_TYPES" v-show="currentLogType === type" :key="type"
          :logs="logs[type + '_' + currentInstanceId]" @scroll-top="handleScrollTop(type)" />
      </div>
    </section> -->

    <el-dropdown trigger="click" style="z-index: 2300;" placement="bottom" @command="(data) => changeSubTab(data)">
      <span class="el-dropdown-link" style="display: inline-block; height: 35px;line-height: 35px;">
        算法日志<i class="el-icon-arrow-down el-icon--right"></i>
      </span>
      <el-dropdown-menu slot="dropdown" @click="changeSubTab(key)">
        <el-dropdown-item v-for="(item, key) in mainTabs[currentMainTab].tabs" :key="key"
          :class="{ 'tip-choose-active': currentLogType === key }" style="z-index: 2300;"
          :command="{ key, name: '算法日志' }">{{ item }}{{ counts[key] > 0 ? counts[key] : '' }}</el-dropdown-item>
      </el-dropdown-menu>
    </el-dropdown>

    <el-dropdown trigger="click" @command="(data) => changeSubTab(data)">
      <span class="el-dropdown-link" style="display: inline-block; height: 35px; line-height: 35px;">
        调度日志<i class="el-icon-arrow-down el-icon--right"></i>
      </span>
      <el-dropdown-menu slot="dropdown">
        <el-dropdown-item v-for="(item, key) in mainTabs['调度日志'].tabs" :key="key"
          :class="{ 'tip-choose-active': currentLogType === key }" style="z-index: 2300;"
          :command="{ key, name: '调度日志' }">{{ item }}{{ counts[key] > 0 ? counts[key] : '' }}</el-dropdown-item>
      </el-dropdown-menu>
    </el-dropdown>
    <div class="log-containers">
      <log v-for="type in LOG_TYPES" v-show="currentLogType === type" :key="type"
        :logs="logs[type + '_' + currentInstanceId]" @scroll-top="handleScrollTop(type)" />
    </div>
  </div>
</template>

<script>
/**
 *
 *  Copyright 2019 The FATE Authors. All Rights Reserved.
 *
 *  Licensed under the Apache License, Version 2.0 (the "License");
 *  you may not use this file except in compliance with the License.
 *  You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 *  Unless required by applicable law or agreed to in writing, software
 *  distributed under the License is distributed on an "AS IS" BASIS,
 *  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 *  See the License for the specific language governing permissions and
 *  limitations under the License.
 *
 */

import { mapGetters } from "vuex";
import IconHoverAndActive from "@/components/IconHoverAndActive";
import Log from "@/components/Log";
import ReconnectingWebSocket from "@/utils/ReconnectingWebSocket";
import { getInstanceId } from "@/api/chart";
const LOG_TYPES = [
  "partyError",
  "partyWarning",
  "partyInfo",
  "partyDebug",
  "jobSchedule",
  "jobError"
];

const [
  PARTY_ERROR,
  PARTY_WARNING,
  PARTY_INFO,
  PARTY_DEBUG,
  JOB_SCHEDULE,
  JOB_ERROR
] = LOG_TYPES;

const LOG_TYPES_CAT = {
  logSize: "logSize",
  log: "log",
  [PARTY_ERROR]: "log",
  [PARTY_WARNING]: "log",
  [PARTY_INFO]: "log",
  [PARTY_DEBUG]: "log",
  [JOB_SCHEDULE]: "log",
  [JOB_ERROR]: "log"
};

function createTabObj(tabs, current, ...args) {
  return {
    tabs,
    current,
    ...args
  };
}

export default {
  components: {
    IconHoverAndActive,
    Log
  },
  filters: {
    capitalize(str) {
      return str.substring(0, 1).toUpperCase() + str.substring(1);
    }
  },
  props: {
    ids: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      currentMainTab: "算法日志",
      algorithmTab: createTabObj(
        {
          [PARTY_ERROR]: "错误",
          [PARTY_WARNING]: "警告",
          [PARTY_INFO]: "提示",
          [PARTY_DEBUG]: "调试"
        },
        PARTY_INFO
      ),
      scheduleTab: createTabObj(
        {
          [JOB_SCHEDULE]: "作业调度",
          [JOB_ERROR]: "作业错误"
        },
        JOB_SCHEDULE
      ),
      logs: {},
      counts: {},
      logSizeHasRecevied: false,
      expandAll: false,

      // 高可用支持，多台机器，多份日志展示
      instanceId: [],
      currentInstanceId: "",

      runningInterval: null
    };
  },
  computed: {
    ...mapGetters(["icons"]),
    LOG_TYPES() {
      return LOG_TYPES;
    },
    mainTabs() {
      return {
        算法日志: this.algorithmTab,
        调度日志: this.scheduleTab
      };
    },
    currentLogType() {
      return (
        this.mainTabs[this.currentMainTab] &&
        this.mainTabs[this.currentMainTab].current
      );
    },
    instanceSelection() {
      const list = [];
      for (const id of this.instanceId) {
        list.push({
          label: id,
          value: id
        });
      }
      return list;
    },
  },
  watch: {
    logSizeHasRecevied(val) {
      if (val) {
        this.onPull(this.currentLogType);
      }
    },
    counts: {
      handler(val, oldVal) {
        for (const key in val) {
          if (val.hasOwnProperty(key)) {
            if (val[key] !== oldVal[key] && key === this.currentLogType) {
              this.onPull(key, false);
            }
          }
        }
      },
      deep: true
    }
  },
  created() {
    this.getInstanceIdFromFlow().then(() => {
      this.initLogSocket();
    });
  },
  beforeDestroy() {
    this.runningInterval && clearInterval(this.runningInterval);
    this.ws && this.ws.close();
  },
  methods: {
    changeMainTab(tab) {
      if (this.currentMainTab === tab) {
        return;
      }
      this.currentMainTab = tab;
      this.shouldInitLogByType(this.currentLogType);
    },
    changeSubTab({ key, name }) {
      if (this.currentLogType === key) {
        return;
      }
      this.currentMainTab = name
      this.mainTabs[name].current = key;

      this.shouldInitLogByType(key);

    },
    shouldInitLogByType(type) {
      return (
        !this.logs[type + "_" + this.currentInstanceId] && this.onPull(type)
      );
    },
    getInstanceIdFromFlow() {
      return getInstanceId().then(res => {
        const result = [];
        for (const [instance] of Object.entries(res.data)) {
          if (instance.host === window.location.host) {
            this.currentInstanceId = instance.instance_id;
          }
          result.push(instance.instance_id);
        }
        if (!this.currentInstanceId) {
          this.currentInstanceId = result[0];
        }
        this.instanceId = result;
      });
    },
    initLogSocket() {
      if (!this.ws) {
        const { jobId, role, partyId } = this.ids;
        if (!jobId || !role || !partyId) {
          console.warn(`Missing required parameters`);
        }
        this.ws = new ReconnectingWebSocket(
          `/fateboard-ui/log/new/${jobId}/${role}/${partyId}/default`
        );
        this.ws.addEventListener("message", event => {
          const res = { data: JSON.parse(event.data) };
          if (res.data[JOB_ERROR] !== undefined) {
            res.type = "logSize";
          } else {
            res.type = "log";
          }
          this.handleLogMessage(res);
        });
        this.ws.addEventListener("open", () => {
          this.intervalPull();
        });
      }
      return this.ws;
    },
    handleLogMessage(data) {
      const type = LOG_TYPES_CAT[data.type];
      switch (type) {
        case "logSize":
          this.handleLogSizeResponse(data.data);
          break;
        case "log":
          this.insertLogs(data.data);
          break;
        default:
          break;
      }
    },
    handleLogSizeResponse(size) {
      if (!this.logSizeHasRecevied) {
        this.logSizeHasRecevied = true;
      }
      this.setLogSize(size);
    },
    setLogSize(size) {
      this.counts = Object.assign({}, this.counts, size);
    },
    onPull(type, backward = true) {
      const count = this.counts[type];
      const size = 50;
      const logs = this.logs[type + "_" + this.currentInstanceId] || [];
      const instanceId = this.currentInstanceId;
      let begin;
      let end;
      if (!logs.length) {
        end = count;
        begin = Math.max(end - size, 1);
      } else {
        if (backward) {
          end = parseFloat(logs[0].lineNum) - 1;
          begin = Math.max(1, end - size);
        } else {
          begin = parseFloat(logs[logs.length - 1].lineNum) + 1;
          end = count;
        }
      }

      if (count > 0) {
        if (end < begin) {
          return;
        }
        this.ws &&
          this.ws.send(
            JSON.stringify({
              instanceId,
              type,
              begin,
              end
            })
          );
      } else {
        this.logs[type + "_" + this.currentInstanceId] = [];
      }
    },
    onCountPull() {
      const type = "logSize";
      const instanceId = this.currentInstanceId;
      this.ws.send(
        JSON.stringify({
          type,
          instanceId
        })
      );
    },
    intervalPull() {
      if (!this.runningInterval) {
        this.onCountPull();
        this.runningInterval = setInterval(() => {
          this.onCountPull();
        }, 10000);
      }
    },
    insertLogs(data) {
      const { type, data: target } = data;
      const logs = this.logs[type + "_" + this.currentInstanceId] || [];
      let result = [];
      if (logs.length) {
        const targetRange = this.getLogsRange(target);
        const originRange = this.getLogsRange(logs);
        if (targetRange[0] > originRange[1]) {
          result = result.concat(logs, target);
        } else if (targetRange[1] < originRange[0]) {
          result = result.concat(target, logs);
        } else {
          const start = Math.max(targetRange[0], originRange[0]);
          const end = Math.min(targetRange[1], originRange[1]);
          const startIndex = logs.findIndex(
            value => Math.abs(parseFloat(value.lineNum) - start) < 0.001
          );
          const endIndex = logs.findIndex(
            value => Math.abs(parseFloat(value.lineNum) - end) < 0.001
          );
          result = logs.slice();
          result.splice(startIndex, endIndex - startIndex + 1, ...target);
        }
      } else {
        result = target;
      }
      result = result.map(item => Object.freeze(item));
      this.logs = {
        ...this.logs,
        [type + "_" + this.currentInstanceId]: result
      };
    },
    getLogsRange(arr) {
      return [
        parseFloat(arr[0].lineNum),
        parseFloat(arr[arr.length - 1].lineNum)
      ];
    },
    handleScrollTop(type) {
      this.onPull(type);
    },
    toggle() {
      this.expandAll = !this.expandAll;
      if (this.expandAll) {
        this.$nextTick(() => {
          this.$el.scrollIntoView();
        });
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.log-expanded {
  height: calc(100% - 28px) !important;
}

.log-section {
  width: calc(100% - 48px);
  height: 100%;
  position: absolute;


  .tip-choose {
    display: flex;
    align-items: center;
    font-weight: 500;
    $h: 26px;
    margin-right: 24px;
    padding: 0 5px 0 0;
    line-height: $h;
    border-radius: $h;
    cursor: pointer;

    .tip-content {
      padding: 0 8px 0 0;
      font-size: 14px;
      color: #6a6c75;
    }

    .tip-count {
      min-width: 16px;
      height: 16px;
      padding: 0 5px;
      border-radius: 2px;
      line-height: 16px;
      text-align: center;
      color: #fff;
    }

    .error {
      background: #ff4f38;
    }

    .warning {
      background: #fccf19;
    }

    .info {
      background: #0ec7a5;
    }

    .debug {
      background: #4159d1;
    }

    &:hover {
      .tip-content {
        color: #4159d1;
        text-decoration: underline;
      }
    }
  }

  .tip-choose-active {
    .tip-content {
      color: #4159d1;
    }
  }

  .log-containers {
    height: 100%;
    padding: 0px 12px 0px 0px;
    overflow: auto;
    width: 100%;
    position: relative;
    background-color: #fafafc;
  }

  .log-content {
    background-color: #fafafc;
  }
}

.type-name {
  width: 100%;
  height: 35px;
  line-height: 35px;
  text-align: center;
  padding: 0 16px;
  font-size: 12px;
  cursor: pointer;
}

.type-name-active {
  background-color: #fff;
  border-top: 2px solid #0068fa;
}

.el-icon-back {
  position: absolute;
  right: 0;
  font-size: 20px;
  cursor: pointer;
  color: #4159d1;
}
</style>
