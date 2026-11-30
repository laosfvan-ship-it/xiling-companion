const seed = {
  "version": "v1.1-westlake",
  "scenic_info": {
    "scenic_id": "xiling_yinshe_hz",
    "name": "西泠印社",
    "city": "杭州",
    "district": "西湖孤山南麓",
    "summary": "晚清创社的天下第一名社，集金石篆刻、园林雅集与文人护宝故事于一体的文化秘境。",
    "default_voice_profile": {
      "voice_id": "guide_humanities_warm_01",
      "style": "人文播客/熟人导游叙事感",
      "speed": 1,
      "fallback_policy": "text_card_first_with_audio_alert"
    }
  },
  "poi_spots": [
    {
      "poi_id": "poi_01_shemen",
      "scenic_id": "xiling_yinshe_hz",
      "name": "社门与月洞门",
      "aliases": [
        "西泠印社大门",
        "月洞门",
        "山门"
      ],
      "order_index": 1,
      "geo_fence": {
        "lat": 30.2512,
        "lng": 120.1398,
        "radius_m": 25
      },
      "visual_anchor_hint": "退后两步平视圆拱门洞与门额题刻，把门洞当画框看里面的石阶与竹影",
      "one_line_highlight": "一扇圆拱月洞门，把西湖热闹隔在山林之外",
      "cover_image_url": "/assets/images/poi_01_cover.jpg",
      "detail_image_url": "/assets/images/poi_01_detail.jpg",
      "storyline_tags": [
        "入园破冰",
        "创社文脉"
      ],
      "stories": [
        {
          "story_id": "story_01_main",
          "title": "不用懂篆字，也能看懂的文人院落",
          "story_type": "guide_oral",
          "is_locked": false,
          "pack_id": "free_core",
          "verified_facts": [
            "西泠印社创立于清光绪三十年（1904年），由丁辅之、王福庵、叶为铭、吴隐等发起。",
            "园林依孤山而建，融合了江南园林造景与摩崖题刻、印学建筑。"
          ],
          "segments": [
            {
              "segment_id": "seg_01_01",
              "title": "第 1 节 · 一门之隔两种节奏",
              "duration_sec": 24,
              "oral_text": "走到这儿，先别急着往里冲。你退后两步，看看眼前这道圆拱形的月洞门——门外是西湖边的人来人往，可视线一穿过去，石阶和竹影一下就把喧嚣挡住了。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_01_01.m4a"
            },
            {
              "segment_id": "seg_01_02",
              "title": "第 2 节 · 四位印人凑出来的名社",
              "duration_sec": 36,
              "oral_text": "很多人以为这儿过去是官府大院，其实不是。1904年，丁辅之、王福庵、叶为铭、吴隐四位杭州金石家，共同发起、逐步营建了西泠印社，后来吴昌硕任首任社长。它最大的特别，是把文人篆刻和孤山山林融成了一座活态园林。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_01_02.m4a"
            },
            {
              "segment_id": "seg_01_03",
              "title": "第 3 节 · 顺着石阶往上逛",
              "duration_sec": 20,
              "oral_text": "跨过这道门槛，咱们就正式进山了。沿园路慢慢往前走，第一站去柏堂和莲池看看。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_01_03.m4a"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "沿园路 去柏堂与莲池",
              "target_poi_id": "poi_02_baitang"
            }
          ],
          "source_facts": [
            "西泠印社创立于清光绪三十年（1904年），由丁辅之、王福庵、叶为铭、吴隐等金石家在杭州孤山南麓发起创社。",
            "1913年（民国二年），吴昌硕被公推为首任社长。",
            "印社依孤山山势而建，不设高大牌坊，以圆拱形月洞门借景山径石阶。"
          ]
        }
      ],
      "map_short_name": "社门",
      "zone": "xiling_core",
      "map_node": {},
      "adjacent_poi_ids": [
        "poi_02_baitang"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_01_1",
          "cue_keyword": "月洞门门额",
          "caption_15": "抬头看门额，圆拱刚好框住石阶",
          "focus_hint": "退后两步平视圆拱门洞与门额题刻"
        },
        {
          "frame_id": "f_01_2",
          "cue_keyword": "依山石阶",
          "caption_15": "印人聚集于此，沿山势营建印社",
          "focus_hint": "观察门内顺山势向上延伸的石阶与竹影"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "退后两步平视圆拱门洞与门额题刻，把门洞当画框看里面的石阶与竹影",
          "segments": [
            {
              "segment_id": "seg_01_01",
              "title": "第 1 节 · 一门之隔两种节奏",
              "duration_sec": 24,
              "oral_text": "走到这儿，先别急着往里冲。你退后两步，看看眼前这道圆拱形的月洞门——门外是西湖边的人来人往，可视线一穿过去，石阶和竹影一下就把喧嚣挡住了。"
            },
            {
              "segment_id": "seg_01_02",
              "title": "第 2 节 · 四位印人凑出来的名社",
              "duration_sec": 36,
              "oral_text": "很多人以为这儿过去是官府大院，其实不是。1904年，丁辅之、王福庵、叶为铭、吴隐四位杭州金石家，共同发起、逐步营建了西泠印社，后来吴昌硕任首任社长。它最大的特别，是把文人篆刻和孤山山林融成了一座活态园林。"
            },
            {
              "segment_id": "seg_01_03",
              "title": "第 3 节 · 顺着石阶往上逛",
              "duration_sec": 20,
              "oral_text": "跨过这道门槛，咱们就正式进山了。沿园路慢慢往前走，第一站去柏堂和莲池看看。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看月洞门圆拱框景与顺山势向上的青石台阶",
          "duration_sec": 28,
          "oral_text": "这道月洞门后面，就是1904年创社的西泠印社。它不是古代官家园林，而是四位金石家共同发起的文人社团，首任社长是吴昌硕。跨过门洞顺台阶往上，节奏一下就慢下来。"
        },
        "insider_tips": {
          "visual_anchor_hint": "留意门洞内外明暗反差，以及门框对山径的“框景”效果",
          "duration_sec": 26,
          "oral_text": "看门道啦：中式园林讲究“框景”。你站在门外往里瞄，圆拱门洞像一只天然取景框，把杂乱的街景裁掉，只留一截石阶和绿意，进门前先感受一下这份“闹中取静”。"
        }
      }
    },
    {
      "poi_id": "poi_02_baitang",
      "scenic_id": "xiling_yinshe_hz",
      "name": "柏堂与莲池",
      "aliases": [
        "柏堂",
        "莲池",
        "竹阁一带"
      ],
      "order_index": 2,
      "geo_fence": {
        "lat": 30.25145,
        "lng": 120.13965,
        "radius_m": 25
      },
      "visual_anchor_hint": "先看柏堂木构厅堂格局，再低头看堂前小莲池里的山石倒影",
      "one_line_highlight": "创社初期文人雅集地，方寸莲池藏着山水格局",
      "cover_image_url": "/assets/images/poi_02_cover.jpg",
      "detail_image_url": "/assets/images/poi_02_detail.jpg",
      "storyline_tags": [
        "文人雅集",
        "园林意境"
      ],
      "stories": [
        {
          "story_id": "story_02_main",
          "title": "金石同好是怎么在这里雅集的？",
          "story_type": "guide_oral",
          "is_locked": false,
          "pack_id": "free_core",
          "verified_facts": [
            "柏堂一带历史悠久，印社成立后成为社员雅集、品评金石书画的重要活动场所。",
            "西泠印社首任社长为吴昌硕，印社常在春秋两季举行雅集。"
          ],
          "segments": [
            {
              "segment_id": "seg_02_01",
              "title": "第 1 节 · 爬完第一段台阶歇口气",
              "duration_sec": 22,
              "oral_text": "走完入口那段台阶，眼前豁然开一点的就是柏堂。先别急着往高处爬，你低头看看堂前这方小水池。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_02_01.m4a"
            },
            {
              "segment_id": "seg_02_02",
              "title": "第 2 节 · 印社最早的客厅",
              "duration_sec": 34,
              "oral_text": "柏堂名字源自古时堂前的老柏树，印社刚成立那会儿，社员春秋雅集、聊印学，多半聚在这座厅堂里。堂前引山泉蓄成莲池，地方虽然不大，可石壁、树影全倒映在水里，很有文人书斋的气韵。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_02_02.m4a"
            },
            {
              "segment_id": "seg_02_03",
              "title": "第 3 节 · 往旁边的长廊走",
              "duration_sec": 18,
              "oral_text": "在池边吹吹风，咱们顺着旁边的游廊往印人印廊走，去看看红白线条里的门道。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_02_03.m4a"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "沿游廊前行 → 去印人印廊看印章",
              "target_poi_id": "poi_03_yinlang"
            }
          ],
          "source_facts": [
            "柏堂位于西泠印社前山，相传古时堂前曾有陈朝古柏，印社创立初期社员常在此集会。",
            "柏堂前辟有莲池，池水引自山泉，池畔错落山石与题刻。"
          ]
        }
      ],
      "map_short_name": "柏堂",
      "zone": "xiling_core",
      "map_node": {},
      "adjacent_poi_ids": [
        "poi_03_yinlang"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_02_1",
          "cue_keyword": "柏堂厅堂",
          "caption_15": "当年社员春秋雅集、讨论印学的地方",
          "focus_hint": "看木构厅堂柏堂的匾额与敞轩格局"
        },
        {
          "frame_id": "f_02_2",
          "cue_keyword": "堂前莲池",
          "caption_15": "池子不大，山泉水把石壁倒影收进来了",
          "focus_hint": "低头看堂前小莲池的水面倒影与池畔太湖石"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "先看柏堂木构厅堂格局，再低头看堂前小莲池里的山石倒影",
          "segments": [
            {
              "segment_id": "seg_02_01",
              "title": "第 1 节 · 爬完第一段台阶歇口气",
              "duration_sec": 22,
              "oral_text": "走完入口那段台阶，眼前豁然开一点的就是柏堂。先别急着往高处爬，你低头看看堂前这方小水池。"
            },
            {
              "segment_id": "seg_02_02",
              "title": "第 2 节 · 印社最早的客厅",
              "duration_sec": 34,
              "oral_text": "柏堂名字源自古时堂前的老柏树，印社刚成立那会儿，社员春秋雅集、聊印学，多半聚在这座厅堂里。堂前引山泉蓄成莲池，地方虽然不大，可石壁、树影全倒映在水里，很有文人书斋的气韵。"
            },
            {
              "segment_id": "seg_02_03",
              "title": "第 3 节 · 往旁边的长廊走",
              "duration_sec": 18,
              "oral_text": "在池边吹吹风，咱们顺着旁边的游廊往印人印廊走，去看看红白线条里的门道。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看柏堂木构厅堂与堂前山泉莲池",
          "duration_sec": 26,
          "oral_text": "柏堂是西泠印社创社初期社员春秋雅集的核心厅堂。堂前这方莲池引的是山泉水，面积不大，却把周围太湖石和绿树都收进了倒影里，是印社前山最清雅的歇脚点。"
        },
        "insider_tips": {
          "visual_anchor_hint": "对比水池水面与身后石壁高度，体会小空间做山水",
          "duration_sec": 25,
          "oral_text": "这里看的是“小中见大”。山坡地方窄，盖不了大湖，造园的人就在厅堂前挖一方小莲池。水面一平，空间感立刻往下延伸了一倍，这就是江南山地园林的巧思。"
        }
      }
    },
    {
      "poi_id": "poi_03_yinlang",
      "scenic_id": "xiling_yinshe_hz",
      "name": "印人印廊",
      "aliases": [
        "印廊",
        "壁嵌印石"
      ],
      "order_index": 3,
      "geo_fence": {
        "lat": 30.25165,
        "lng": 120.1395,
        "radius_m": 25
      },
      "visual_anchor_hint": "沿着长廊墙壁走，挑两方相邻的印刻，对比线条是凸出来还是凹进去",
      "one_line_highlight": "一面墙读懂历代篆刻名家，分清朱文与白文",
      "cover_image_url": "/assets/images/poi_03_cover.jpg",
      "detail_image_url": "/assets/images/poi_03_detail.jpg",
      "storyline_tags": [
        "小白看门道",
        "篆刻审美"
      ],
      "stories": [
        {
          "story_id": "story_03_main",
          "title": "不认字也能看懂印章的“脾气”",
          "story_type": "beginner_guide",
          "is_locked": false,
          "pack_id": "free_core",
          "verified_facts": [
            "印廊壁间嵌有历代篆刻名家作品石刻，展示不同流派的印风。",
            "篆刻基本印式分为朱文（阳文，印文呈红色、线条凸起）与白文（阴文，底色呈红色、印文凹下留白）。"
          ],
          "segments": [
            {
              "segment_id": "seg_03_01",
              "title": "第 1 节 · 墙上嵌着一座印章博物馆",
              "duration_sec": 24,
              "oral_text": "走进这条长廊，你往墙面上看，一块块青石板上全嵌着历代名家的印章刻石，等于把一部篆刻史搬到了山壁上。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_03_01.m4a"
            },
            {
              "segment_id": "seg_03_02",
              "title": "第 2 节 · 一秒分清朱文和白文",
              "duration_sec": 35,
              "oral_text": "看印章不用背复杂流派，先分清朱文和白文就行。印文凸出来、盖在纸上留红字的，叫朱文；把字刻凹进去、盖出来红底白字的，叫白文。一刚一柔，全靠刻刀在方寸之间走出来，这正是印廊最直观的看点。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_03_02.m4a"
            },
            {
              "segment_id": "seg_03_03",
              "title": "第 3 节 · 顺山径去找神秘石刻",
              "duration_sec": 18,
              "oral_text": "记住了这招，待会去文创区盖章就能派上用场。现在咱们继续往上，去鸿雪径看看。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_03_03.m4a"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "沿山径上行 → 去鸿雪径与“印藏”石刻",
              "target_poi_id": "poi_04_yincang"
            }
          ],
          "source_facts": [
            "印廊嵌有历代篆刻名家印谱石刻与印人相关碑刻。",
            "中国篆刻最基本的两种表现形式为朱文（阳文，印文凸起、盖出红字）与白文（阴文，印文凹陷、盖出红底白字）。"
          ]
        }
      ],
      "map_short_name": "印廊",
      "zone": "xiling_core",
      "map_node": {},
      "adjacent_poi_ids": [
        "poi_04_yincang"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_03_1",
          "cue_keyword": "廊壁印刻",
          "caption_15": "看清红底白字，还是白底红字",
          "focus_hint": "靠近长廊墙壁，对比不同印面刻石的凹凸线条"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "沿着长廊墙壁走，挑两方相邻的印刻，对比线条是凸出来还是凹进去",
          "segments": [
            {
              "segment_id": "seg_03_01",
              "title": "第 1 节 · 墙上嵌着一座印章博物馆",
              "duration_sec": 24,
              "oral_text": "走进这条长廊，你往墙面上看，一块块青石板上全嵌着历代名家的印章刻石，等于把一部篆刻史搬到了山壁上。"
            },
            {
              "segment_id": "seg_03_02",
              "title": "第 2 节 · 一秒分清朱文和白文",
              "duration_sec": 35,
              "oral_text": "看印章不用背复杂流派，先分清朱文和白文就行。印文凸出来、盖在纸上留红字的，叫朱文；把字刻凹进去、盖出来红底白字的，叫白文。一刚一柔，全靠刻刀在方寸之间走出来，这正是印廊最直观的看点。"
            },
            {
              "segment_id": "seg_03_03",
              "title": "第 3 节 · 顺山径去找神秘石刻",
              "duration_sec": 18,
              "oral_text": "记住了这招，待会去文创区盖章就能派上用场。现在咱们继续往上，去鸿雪径看看。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看廊壁嵌石上的历代印章刻石",
          "duration_sec": 25,
          "oral_text": "印廊墙上嵌满了历代篆刻名家的印刻。看懂印章最简单的一招：字凸出来、盖出红字的是朱文；字刻凹进去、盖出红底白字的是白文。边走边比对，一眼就能看出味道。"
        },
        "insider_tips": {
          "visual_anchor_hint": "观察印面边框残破感与刀法节奏",
          "duration_sec": 26,
          "oral_text": "行家看印爱看“刀味”和“残破”。你看有些印边故意留出一点斑驳缺口，不是刻坏了，而是为了模仿古玺经过风化的金石质感，让方方正正的印面透出透气感。"
        }
      }
    },
    {
      "poi_id": "poi_04_yincang",
      "scenic_id": "xiling_yinshe_hz",
      "name": "鸿雪径与“印藏”石刻",
      "aliases": [
        "印藏",
        "鸿雪径",
        "李叔同印藏"
      ],
      "order_index": 4,
      "geo_fence": {
        "lat": 30.2518,
        "lng": 120.1394,
        "radius_m": 20
      },
      "visual_anchor_hint": "放慢脚步看山径一侧的天然石壁，找一找“印藏”二字摩崖石刻与下方石龛",
      "one_line_highlight": "林间曲径上的摩崖题刻，李叔同把印章托付于此",
      "cover_image_url": "/assets/images/poi_04_cover.jpg",
      "detail_image_url": "/assets/images/poi_04_detail.jpg",
      "storyline_tags": [
        "高光故事",
        "李叔同",
        "文人风骨"
      ],
      "stories": [
        {
          "story_id": "story_04_main",
          "title": "李叔同出家前的最后一次金石托付",
          "story_type": "guide_oral",
          "is_locked": false,
          "pack_id": "free_core",
          "verified_facts": [
            "李叔同出家前将常用印章赠予西泠印社；印社在鸿雪径石壁开凿庋藏，叶为铭作“印藏”题记。"
          ],
          "segments": [
            {
              "segment_id": "seg_04_01",
              "title": "第 1 节 · 山壁上凿出来的藏宝处",
              "duration_sec": 24,
              "oral_text": "走到鸿雪径这段山路，树荫更密了。你留意看旁边天然山壁，石头上刻着“印藏”两个大字，下面还凿出了石龛。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_04_01.m4a"
            },
            {
              "segment_id": "seg_04_02",
              "title": "第 2 节 · 李叔同出家前的郑重托付",
              "duration_sec": 38,
              "oral_text": "这背后有一段特别动人的真事。1918年，李叔同准备在虎跑出家，决定放下尘缘，唯独舍不得自己半生心爱之物——九十多方印章。他把印章全托付给了西泠印社，社友们便在山壁凿龛封存，刻下“印藏”二字，成了印社最重情义的印记之一。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_04_02.m4a"
            },
            {
              "segment_id": "seg_04_03",
              "title": "第 3 节 · 前方就是印社镇社之宝",
              "duration_sec": 18,
              "oral_text": "人与印的君子之交，就刻在这块石头里了。再往前走几步，咱们去看印社最重要的镇社之宝——汉三老石室。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_04_03.m4a"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "继续前行 去汉三老石室听护宝硬仗",
              "target_poi_id": "poi_05_sanlao"
            }
          ],
          "source_facts": [
            "鸿雪径为西泠印社山腰幽径，沿途留有多处文人摩崖石刻，包括“印藏”石刻。",
            "1918年（民国七年），李叔同（弘一法师）在杭州虎跑出家前，将自己珍藏的九十余方印章赠予西泠印社，社员凿壁建“印藏”石龛并刻铭纪念。"
          ]
        }
      ],
      "map_short_name": "鸿雪径",
      "zone": "xiling_core",
      "map_node": {},
      "adjacent_poi_ids": [
        "poi_05_sanlao"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_04_1",
          "cue_keyword": "“印藏”石刻",
          "caption_15": "山壁石龛里，藏着李叔同出家前的印章",
          "focus_hint": "留意山径旁石壁上的“印藏”摩崖题刻与石龛位置"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "放慢脚步看山径一侧的天然石壁，找一找“印藏”二字摩崖石刻与下方石龛",
          "segments": [
            {
              "segment_id": "seg_04_01",
              "title": "第 1 节 · 山壁上凿出来的藏宝处",
              "duration_sec": 24,
              "oral_text": "走到鸿雪径这段山路，树荫更密了。你留意看旁边天然山壁，石头上刻着“印藏”两个大字，下面还凿出了石龛。"
            },
            {
              "segment_id": "seg_04_02",
              "title": "第 2 节 · 李叔同出家前的郑重托付",
              "duration_sec": 38,
              "oral_text": "这背后有一段特别动人的真事。1918年，李叔同准备在虎跑出家，决定放下尘缘，唯独舍不得自己半生心爱之物——九十多方印章。他把印章全托付给了西泠印社，社友们便在山壁凿龛封存，刻下“印藏”二字，成了印社最重情义的印记之一。"
            },
            {
              "segment_id": "seg_04_03",
              "title": "第 3 节 · 前方就是印社镇社之宝",
              "duration_sec": 18,
              "oral_text": "人与印的君子之交，就刻在这块石头里了。再往前走几步，咱们去看印社最重要的镇社之宝——汉三老石室。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看山壁上的“印藏”摩崖题刻与石龛",
          "duration_sec": 28,
          "oral_text": "鸿雪径石壁上的“印藏”二字，纪念的是1918年李叔同出家前把九十多方珍藏印章托付给西泠印社的往事。社友们凿山壁建石龛封存，成了印社一段动人的文人佳话。"
        },
        "insider_tips": {
          "visual_anchor_hint": "观察摩崖石刻顺应岩石天然起伏的刻法",
          "duration_sec": 25,
          "oral_text": "西泠印社最特别的一点，是把书法和篆刻直接搬上天然山壁，叫“摩崖石刻”。你看这些字不是刻在磨平的墓碑上，而是顺着岩石凹凸走笔，让石头和字长在了一起。"
        }
      }
    },
    {
      "poi_id": "poi_05_sanlao",
      "scenic_id": "xiling_yinshe_hz",
      "name": "汉三老石室",
      "aliases": [
        "汉三老石碑",
        "汉三老讳字忌日碑",
        "三老石室"
      ],
      "order_index": 5,
      "geo_fence": {
        "lat": 30.25195,
        "lng": 120.1393,
        "radius_m": 20
      },
      "visual_anchor_hint": "站在石砌建筑前，抬头看“汉三老石室”门额与全石结构墙体",
      "one_line_highlight": "筹八千大洋赎回的东汉古碑，印社镇社之宝",
      "cover_image_url": "/assets/images/poi_05_cover.jpg",
      "detail_image_url": "/assets/images/poi_05_detail.jpg",
      "storyline_tags": [
        "高光故事",
        "硬核护宝",
        "镇社之宝"
      ],
      "stories": [
        {
          "story_id": "story_05_main",
          "title": "八千大洋护宝：文人把东汉国宝留在中国",
          "story_type": "guide_oral",
          "is_locked": false,
          "pack_id": "free_core",
          "verified_facts": [
            "《汉三老讳字忌日记刻石》约刻于东汉建武二十八年（公元52年）。",
            "1921年，同乡筹资以八千金购回此碑，随后在西泠印社建石室保存。"
          ],
          "segments": [
            {
              "segment_id": "seg_05_01",
              "title": "第 1 节 · 为什么专门给一块石头盖堡垒？",
              "duration_sec": 24,
              "oral_text": "走到这儿，你肯定会多看两眼。印社里一路都是亭子、长廊，怎么偏偏在这儿，用厚石条严严实实砌了一座像小堡垒一样的石屋？门额上刻着五个大字——“汉三老石室”。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_05_01.m4a"
            },
            {
              "segment_id": "seg_05_02",
              "title": "第 2 节 · 为什么这块东汉古碑这么金贵？",
              "duration_sec": 44,
              "oral_text": "里面护着西泠印社的镇社之宝——东汉公元52年的《汉三老讳字忌日碑》。光说它是“浙江现存最早的汉碑”还不够，它金贵在三点：一是字迹卡在篆书往隶书过渡的节点上，浑厚朴拙、极具金石味；二是碑文刻的是先祖讳字与忌日，像一份两千年前的家族祭祀与避讳档案；三是1921年它差点流失海外，印社前辈凑齐八千大洋硬生生赎了回来，次年建石室永久护宝。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_05_02.m4a"
            },
            {
              "segment_id": "seg_05_03",
              "title": "第 3 节 · 带着敬意继续登顶",
              "duration_sec": 18,
              "oral_text": "为了留下这块石碑，大家共同筹资，四处奔走。看完镇社之宝，咱们继续往上，去山顶看华严经塔。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_05_03.m4a"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "继续登阶向山顶 → 去华严经塔",
              "target_poi_id": "poi_06_jingta"
            }
          ],
          "source_facts": [
            "《汉三老讳字忌日碑》刻于东汉建武二十八年（公元52年），1852年出土于浙江余姚，是浙江现存年代最早的汉代碑刻。",
            "1921年西泠印社社员集资八千银元从古董商/日商拟购渠道赎回，1922年建“汉三老石室”贮藏。",
            "碑文记载先祖讳字与忌日，字迹介于篆隶之间，浑厚朴拙。"
          ]
        }
      ],
      "map_short_name": "汉三老",
      "zone": "xiling_core",
      "map_node": {},
      "adjacent_poi_ids": [
        "poi_06_jingta"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_05_1",
          "cue_keyword": "石室门额",
          "caption_15": "看“汉三老石室”门额，里面护着近两千年汉碑",
          "focus_hint": "站在石砌建筑前，抬头看“汉三老石室”门额与全石结构墙体"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "站在石砌建筑前，抬头看“汉三老石室”门额与全石结构墙体",
          "segments": [
            {
              "segment_id": "seg_05_01",
              "title": "第 1 节 · 为什么专门给一块石头盖堡垒？",
              "duration_sec": 24,
              "oral_text": "走到这儿，你肯定会多看两眼。印社里一路都是亭子、长廊，怎么偏偏在这儿，用厚石条严严实实砌了一座像小堡垒一样的石屋？门额上刻着五个大字——“汉三老石室”。"
            },
            {
              "segment_id": "seg_05_02",
              "title": "第 2 节 · 为什么这块东汉古碑这么金贵？",
              "duration_sec": 44,
              "oral_text": "里面护着西泠印社的镇社之宝——东汉公元52年的《汉三老讳字忌日碑》。光说它是“浙江现存最早的汉碑”还不够，它金贵在三点：一是字迹卡在篆书往隶书过渡的节点上，浑厚朴拙、极具金石味；二是碑文刻的是先祖讳字与忌日，像一份两千年前的家族祭祀与避讳档案；三是1921年它差点流失海外，印社前辈凑齐八千大洋硬生生赎了回来，次年建石室永久护宝。"
            },
            {
              "segment_id": "seg_05_03",
              "title": "第 3 节 · 带着敬意继续登顶",
              "duration_sec": 18,
              "oral_text": "为了留下这块石碑，大家共同筹资，四处奔走。看完镇社之宝，咱们继续往上，去山顶看华严经塔。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看厚重石砌的“汉三老石室”建筑外观与门额",
          "duration_sec": 30,
          "oral_text": "眼前这座石室里，护着西泠印社的镇社之宝——东汉公元52年的《汉三老讳字忌日碑》。它字迹介于篆隶之间、记有家族讳字忌日，1921年差点流失海外，印社前辈凑八千大洋赎回并建石室护宝。"
        },
        "insider_tips": {
          "visual_anchor_hint": "留意石室防潮厚石壁设计与门额篆隶笔意",
          "duration_sec": 26,
          "oral_text": "为什么金石家这么拼命护这块碑？因为汉代隶书是书法史上的巅峰，而浙江潮湿、早期汉碑极难留存；再加上碑文记讳字忌日、字形介于篆隶之间，既有史料价值又有书体演变价值，石室为保护碑刻提供了专门空间。"
        }
      }
    },
    {
      "poi_id": "poi_06_jingta",
      "scenic_id": "xiling_yinshe_hz",
      "name": "华严经塔",
      "aliases": [
        "经塔",
        "西泠经塔"
      ],
      "order_index": 6,
      "geo_fence": {
        "lat": 30.2521,
        "lng": 120.1392,
        "radius_m": 20
      },
      "visual_anchor_hint": "先抬头看石塔在树影里的轮廓，再走近看塔身上细密的经文雕刻",
      "one_line_highlight": "山林间的石塔，镌刻着经文与题记",
      "cover_image_url": "/assets/images/poi_06_cover.jpg",
      "detail_image_url": "/assets/images/poi_06_detail.jpg",
      "storyline_tags": [
        "建筑遗存",
        "历史厚度"
      ],
      "stories": [
        {
          "story_id": "story_06_main",
          "title": "山林间的古塔与摩崖造像印记",
          "story_type": "guide_oral",
          "is_locked": false,
          "pack_id": "free_core",
          "verified_facts": [
            "华严经塔建于1924年，弘一法师撰书《西泠华严经塔写经题偈》，镌刻于塔上。"
          ],
          "segments": [
            {
              "segment_id": "seg_06_01",
              "title": "第 1 节 · 林间冒出一座石塔",
              "duration_sec": 22,
              "oral_text": "再往上走一段，树影之间就立着这座精巧的石塔——华严经塔。从远处看它挺秀气，你走近两步再细看塔身。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_06_01.m4a"
            },
            {
              "segment_id": "seg_06_02",
              "title": "第 2 节 · 经文与题记留在石塔上",
              "duration_sec": 32,
              "oral_text": "这座塔建于1924年，塔身镌有经文和建塔题记。印社的前辈们把刻刀功夫从印章搬到了整座石塔上，让石塔本身也成了一座立体的石刻艺术品。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_06_02.m4a"
            },
            {
              "segment_id": "seg_06_03",
              "title": "第 3 节 · 再走几步就到山顶观景台",
              "duration_sec": 18,
              "oral_text": "绕塔看一圈，前面再上几级台阶就是四照阁了。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_06_03.m4a"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "登顶孤山观湖台 → 去四照阁",
              "target_poi_id": "poi_07_sizhaoge"
            }
          ],
          "source_facts": [
            "华严经塔建于1924年（民国十三年），为石塔，塔身镌刻《华严经》经文及题记，坐落于孤山山腰偏上林间。"
          ]
        }
      ],
      "map_short_name": "华严塔",
      "zone": "xiling_core",
      "map_node": {},
      "adjacent_poi_ids": [
        "poi_07_sizhaoge"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_06_1",
          "cue_keyword": "石塔塔身",
          "caption_15": "凑近看塔身石壁，密密麻麻全是经文",
          "focus_hint": "抬头看石塔轮廓，再平视塔身雕刻的细密经文"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "先抬头看石塔在树影里的轮廓，再走近看塔身上细密的经文雕刻",
          "segments": [
            {
              "segment_id": "seg_06_01",
              "title": "第 1 节 · 林间冒出一座石塔",
              "duration_sec": 22,
              "oral_text": "再往上走一段，树影之间就立着这座精巧的石塔——华严经塔。从远处看它挺秀气，你走近两步再细看塔身。"
            },
            {
              "segment_id": "seg_06_02",
              "title": "第 2 节 · 经文与题记留在石塔上",
              "duration_sec": 32,
              "oral_text": "这座塔建于1924年，塔身镌有经文和建塔题记。印社的前辈们把刻刀功夫从印章搬到了整座石塔上，让石塔本身也成了一座立体的石刻艺术品。"
            },
            {
              "segment_id": "seg_06_03",
              "title": "第 3 节 · 再走几步就到山顶观景台",
              "duration_sec": 18,
              "oral_text": "绕塔看一圈，前面再上几级台阶就是四照阁了。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看石塔造型与塔身密刻经文",
          "duration_sec": 25,
          "oral_text": "华严经塔建于1924年，是一座石塔。走近看你会发现，塔身镌刻着经文和题记，把金石雕刻和石塔建筑揉在了一起。"
        },
        "insider_tips": {
          "visual_anchor_hint": "观察石塔层叠出檐与山坡树冠的比例关系",
          "duration_sec": 24,
          "oral_text": "这座塔体量不算特别高大，但在山坡密林里显得很挺拔，原因在于塔身收分明显、每层出檐利落，刚好和周围高大乔木形成高低错落的节奏。"
        }
      }
    },
    {
      "poi_id": "poi_07_sizhaoge",
      "scenic_id": "xiling_yinshe_hz",
      "name": "四照阁",
      "aliases": [
        "山顶四照阁",
        "观景阁"
      ],
      "order_index": 7,
      "geo_fence": {
        "lat": 30.25225,
        "lng": 120.1391,
        "radius_m": 25
      },
      "visual_anchor_hint": "走到四照阁前平台，转身往西湖方向眺望外西湖水面、湖心岛与远山",
      "one_line_highlight": "登阁望向湖山，感受山园视线的变化",
      "cover_image_url": "/assets/images/poi_07_cover.jpg",
      "detail_image_url": "/assets/images/poi_07_detail.jpg",
      "storyline_tags": [
        "登高观景",
        "最佳机位"
      ],
      "stories": [
        {
          "story_id": "story_07_main",
          "title": "从方寸印石拉到西湖大山水",
          "story_type": "guide_oral",
          "is_locked": false,
          "pack_id": "free_core",
          "verified_facts": [
            "1924年印社迁建四照阁，并在其原址建华严经塔。"
          ],
          "segments": [
            {
              "segment_id": "seg_07_01",
              "title": "第 1 节 · 在高处望向湖山",
              "duration_sec": 24,
              "oral_text": "恭喜你，爬到四照阁附近了。刚才一路都在树荫和石刻里穿行，现在你转过身，往西湖方向看过去。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_07_01.m4a"
            },
            {
              "segment_id": "seg_07_02",
              "title": "第 2 节 · 为什么叫“四照阁”？",
              "duration_sec": 32,
              "oral_text": "之所以叫四照阁，就是因为这儿地势高爽，可以感受四周山园景色。你看脚下是印社层层叠叠的青瓦屋顶，往前推开就是外西湖水面、湖心岛和远山，把“山林金石”和“西湖大景”一下子接通了。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_07_02.m4a"
            },
            {
              "segment_id": "seg_07_03",
              "title": "第 3 节 · 吹完山风准备下山",
              "duration_sec": 18,
              "oral_text": "在这儿歇脚吹吹风最舒服。看完风景，咱们沿园路慢慢走，去题襟馆看看。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_07_03.m4a"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "沿下行山道 → 去题襟馆",
              "target_poi_id": "poi_08_tijinguan"
            },
            {
              "label": "出社看湖 → 去平湖秋月",
              "target_poi_id": "wl_02_pinghuqiuyue"
            }
          ],
          "source_facts": [
            "四照阁位于西泠印社山顶，原为清代建筑，印社创立后修葺作为社中重要楼阁。",
            "因地势高爽、四面湖山景色尽收眼底而得名“四照阁”。"
          ]
        }
      ],
      "map_short_name": "四照阁",
      "zone": "xiling_core",
      "map_node": {},
      "adjacent_poi_ids": [
        "poi_08_tijinguan",
        "wl_02_pinghuqiuyue"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_07_1",
          "cue_keyword": "四照阁前平台",
          "caption_15": "回头望向西湖，苏堤、白堤、湖心岛全在眼底",
          "focus_hint": "走到四照阁前平台，转身往西湖方向眺望外西湖水面、湖心岛与远山"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "走到四照阁前平台，转身往西湖方向眺望外西湖水面、湖心岛与远山",
          "segments": [
            {
              "segment_id": "seg_07_01",
              "title": "第 1 节 · 在高处望向湖山",
              "duration_sec": 24,
              "oral_text": "恭喜你，爬到四照阁附近了。刚才一路都在树荫和石刻里穿行，现在你转过身，往西湖方向看过去。"
            },
            {
              "segment_id": "seg_07_02",
              "title": "第 2 节 · 为什么叫“四照阁”？",
              "duration_sec": 32,
              "oral_text": "之所以叫四照阁，就是因为这儿地势高爽，可以感受四周山园景色。你看脚下是印社层层叠叠的青瓦屋顶，往前推开就是外西湖水面、湖心岛和远山，把“山林金石”和“西湖大景”一下子接通了。"
            },
            {
              "segment_id": "seg_07_03",
              "title": "第 3 节 · 吹完山风准备下山",
              "duration_sec": 18,
              "oral_text": "在这儿歇脚吹吹风最舒服。看完风景，咱们沿园路慢慢走，去题襟馆看看。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "在四照阁附近眺望湖山，留意现场可见范围",
          "duration_sec": 26,
          "oral_text": "四照阁是西泠印社的高处，名字意思就是名称带有四望山水的意趣。站在这里往下看，印社青瓦、树梢与远处景色在一个画面里。"
        },
        "insider_tips": {
          "visual_anchor_hint": "把前景印社屋檐与远景西湖水面框在同一视角",
          "duration_sec": 24,
          "oral_text": "拍照小窍门：别只对着湖水拍，把前景里四照阁的飞檐或山坡树梢带进画面一角，立刻就有“从金石园林望西湖”的纵深感，比在湖边平拍更有层次。"
        }
      }
    },
    {
      "poi_id": "poi_08_tijinguan",
      "scenic_id": "xiling_yinshe_hz",
      "name": "题襟馆",
      "aliases": [
        "题襟馆雅集处"
      ],
      "order_index": 8,
      "geo_fence": {
        "lat": 30.25205,
        "lng": 120.13955,
        "radius_m": 25
      },
      "visual_anchor_hint": "看题襟馆厅堂规制与门额题字，留意周边展陈与庭院格局",
      "one_line_highlight": "印社百年文脉接力之地，海内外金石书画家雅集场所",
      "cover_image_url": "/assets/images/poi_08_cover.jpg",
      "detail_image_url": "/assets/images/poi_08_detail.jpg",
      "storyline_tags": [
        "百年传承",
        "社团精神"
      ],
      "stories": [
        {
          "story_id": "story_08_main",
          "title": "一代代文化人是如何把爱好做成公共遗产的？",
          "story_type": "guide_oral",
          "is_locked": false,
          "pack_id": "free_core",
          "verified_facts": [
            "题襟馆建于1914年，取“襟怀相照、以印会友”之意，为西泠印社社员聚会、展览及印学交流的重要厅堂。"
          ],
          "segments": [
            {
              "segment_id": "seg_08_01",
              "title": "第 1 节 · 下山途中的雅集大厅",
              "duration_sec": 22,
              "oral_text": "从四照阁顺山道往下走，这座敞亮的厅堂就是题襟馆。名字听着很雅，“题襟”说的就是文人朋友聚在一起、互相题诗赠画。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_08_01.m4a"
            },
            {
              "segment_id": "seg_08_02",
              "title": "第 2 节 · 不只属于杭州的百年印学圈",
              "duration_sec": 30,
              "oral_text": "题襟馆的渊源最早从上海书画金石雅集延续过来，后来迁建到孤山，成了西泠印社举办展览和海内外印学交流的重要场所，把百年前的文脉一直传到了今天。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_08_02.m4a"
            },
            {
              "segment_id": "seg_08_03",
              "title": "第 3 节 · 最后一站去盖枚印记",
              "duration_sec": 18,
              "oral_text": "逛完题襟馆，前边就是最后一站文创与篆刻体验区了，去挑一枚属于今天的印记吧。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_08_03.m4a"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "前往最后一站 → 文创与篆刻体验区",
              "target_poi_id": "poi_09_experience"
            }
          ],
          "source_facts": [
            "题襟馆原为清末海上书画金石家雅集之所，后由社员捐建于孤山，成为西泠印社重要展陈与学术交流厅堂。",
            "“题襟”取文人相聚、互赠诗文书画之意。"
          ]
        }
      ],
      "map_short_name": "题襟馆",
      "zone": "xiling_core",
      "map_node": {},
      "adjacent_poi_ids": [
        "poi_09_experience"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_08_1",
          "cue_keyword": "题襟馆匾额",
          "caption_15": "“题襟”意为文人相聚、以印会友",
          "focus_hint": "看题襟馆厅堂规制与门额题字，留意周边展陈与庭院格局"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "看题襟馆厅堂规制与门额题字，留意周边展陈与庭院格局",
          "segments": [
            {
              "segment_id": "seg_08_01",
              "title": "第 1 节 · 下山途中的雅集大厅",
              "duration_sec": 22,
              "oral_text": "从四照阁顺山道往下走，这座敞亮的厅堂就是题襟馆。名字听着很雅，“题襟”说的就是文人朋友聚在一起、互相题诗赠画。"
            },
            {
              "segment_id": "seg_08_02",
              "title": "第 2 节 · 不只属于杭州的百年印学圈",
              "duration_sec": 30,
              "oral_text": "题襟馆的渊源最早从上海书画金石雅集延续过来，后来迁建到孤山，成了西泠印社举办展览和海内外印学交流的重要场所，把百年前的文脉一直传到了今天。"
            },
            {
              "segment_id": "seg_08_03",
              "title": "第 3 节 · 最后一站去盖枚印记",
              "duration_sec": 18,
              "oral_text": "逛完题襟馆，前边就是最后一站文创与篆刻体验区了，去挑一枚属于今天的印记吧。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看题襟馆建筑外观与“题襟馆”匾额",
          "duration_sec": 24,
          "oral_text": "题襟馆是西泠印社举办书画篆刻展览与雅集交流的重要厅堂。“题襟”意为文人相聚、题诗赠画，见证了印社从创社至今海内外以印会友的百年文脉。"
        },
        "insider_tips": {
          "visual_anchor_hint": "关注厅堂展陈信息，了解印社当代传承",
          "duration_sec": 23,
          "oral_text": "很多游客以为西泠印社只是一座古迹园林，其实它至今仍是一个活跃的百年学术社团，题襟馆有时会有书画篆刻展陈，开放与展讯以现场为准，路过时不妨顺眼看看展讯。"
        }
      }
    },
    {
      "poi_id": "poi_09_experience",
      "scenic_id": "xiling_yinshe_hz",
      "name": "文创与篆刻体验区",
      "aliases": [
        "文创店",
        "盖章处",
        "篆刻体验区",
        "印社文创"
      ],
      "order_index": 9,
      "geo_fence": {
        "lat": 30.25135,
        "lng": 120.13985,
        "radius_m": 25
      },
      "visual_anchor_hint": "看看体验区里的印石与盖印印记，辨一辨哪枚是朱文、哪枚是白文",
      "one_line_highlight": "亲手盖一枚朱白印记，把西泠金石记忆带下山",
      "cover_image_url": "/assets/images/poi_09_cover.jpg",
      "detail_image_url": "/assets/images/poi_09_detail.jpg",
      "storyline_tags": [
        "游览收尾",
        "打卡纪念",
        "体验转化"
      ],
      "stories": [
        {
          "story_id": "story_09_main",
          "title": "挑一枚和今天故事呼应的印记带回家",
          "story_type": "guide_oral",
          "is_locked": false,
          "pack_id": "free_core",
          "verified_facts": [
            "西泠印社潜泉印泥制作技艺为国家级非物质文化遗产，园区周边及体验区提供印谱、文创及盖章纪念体验。"
          ],
          "segments": [
            {
              "segment_id": "seg_09_01",
              "title": "第 1 节 · 逛完九站，留一枚印记",
              "duration_sec": 22,
              "oral_text": "走到文创与篆刻体验区，咱们西泠印社九站核心线就圆满走完啦。你可以挑张明信片或小本子，亲手盖一枚西泠印记。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_09_01.m4a"
            },
            {
              "segment_id": "seg_09_02",
              "title": "第 2 节 · 现学现用看印面",
              "duration_sec": 28,
              "oral_text": "盖印的时候刚好用上刚才在印廊聊的小技巧：你看印泥落纸后，红字白底的就是朱文，红底白字的就是白文，亲手按下去那一刻特别有仪式感。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_09_02.m4a"
            },
            {
              "segment_id": "seg_09_03",
              "title": "第 3 节 · 出社后的两条西湖散步线",
              "duration_sec": 22,
              "oral_text": "盖好章出社门，可以继续前往西泠桥、北山街，或平湖秋月与白堤，路线请结合现场标识。你想接着往哪边溜达？",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/v03/seg_09_03.m4a"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "出社后可去 西泠桥",
              "target_poi_id": "wl_01_xilingqiao"
            },
            {
              "label": "出社后可去 平湖秋月",
              "target_poi_id": "wl_02_pinghuqiuyue"
            }
          ],
          "source_facts": [
            "西泠印社文创与篆刻体验区提供印章文化展示、文创周边及盖章体验服务。",
            "印社游览出口紧邻孤山路与西泠桥、平湖秋月方向，可无缝衔接西湖环湖散步。"
          ]
        }
      ],
      "map_short_name": "印记区",
      "zone": "xiling_core",
      "map_node": {},
      "adjacent_poi_ids": [
        "wl_01_xilingqiao",
        "wl_02_pinghuqiuyue"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_09_1",
          "cue_keyword": "印泥与印章盖印台",
          "caption_15": "刚才学的朱文白文，现在就能亲手辨一辨",
          "focus_hint": "看看体验区里的印石与盖印印记，辨一辨哪枚是朱文、哪枚是白文"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "看看体验区里的印石与盖印印记，辨一辨哪枚是朱文、哪枚是白文",
          "segments": [
            {
              "segment_id": "seg_09_01",
              "title": "第 1 节 · 逛完九站，留一枚印记",
              "duration_sec": 22,
              "oral_text": "走到文创与篆刻体验区，咱们西泠印社九站核心线就圆满走完啦。你可以挑张明信片或小本子，亲手盖一枚西泠印记。"
            },
            {
              "segment_id": "seg_09_02",
              "title": "第 2 节 · 现学现用看印面",
              "duration_sec": 28,
              "oral_text": "盖印的时候刚好用上刚才在印廊聊的小技巧：你看印泥落纸后，红字白底的就是朱文，红底白字的就是白文，亲手按下去那一刻特别有仪式感。"
            },
            {
              "segment_id": "seg_09_03",
              "title": "第 3 节 · 出社后的两条西湖散步线",
              "duration_sec": 22,
              "oral_text": "盖好章出社门，可以继续前往西泠桥、北山街，或平湖秋月与白堤，路线请结合现场标识。你想接着往哪边溜达？"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看印石文创与盖章印记展示",
          "duration_sec": 25,
          "oral_text": "这里是西泠印社核心线的最后一站，可以亲手盖一枚朱文或白文印记留作纪念。出社后可以继续游览西泠桥、平湖秋月和白堤，路线与现场开放情况请以标识为准。"
        },
        "insider_tips": {
          "visual_anchor_hint": "观察印泥色泽与盖印均匀受力方式",
          "duration_sec": 24,
          "oral_text": "盖章小窍门：印章蘸印泥时轻轻拍匀、别用力死按；落纸时垂直往下压实，四周微微带一点力，印出来的字口最清晰，不会糊成一团。"
        }
      }
    },
    {
      "poi_id": "wl_03_baidi",
      "scenic_id": "westlake_hangzhou_ext",
      "related_scenic_id": "xiling_yinshe_hz",
      "name": "白堤",
      "aliases": [
        "白沙堤",
        "断桥方向",
        "锦带桥一带"
      ],
      "order_index": 12,
      "tier": "adjacent_full",
      "geo_fence": {
        "lat": 30.2558,
        "lng": 120.1492,
        "radius_m": 40
      },
      "visual_anchor_hint": "看堤岸桃柳相间的景观与石拱桥轮廓，感受两侧里外西湖的开阔变化",
      "one_line_highlight": "连接孤山与湖岸的经典堤道，藏着一个常被误解的名字",
      "cover_image_url": null,
      "detail_image_url": null,
      "storyline_tags": [
        "西湖漫步",
        "白居易",
        "周边推荐"
      ],
      "stories": [
        {
          "story_id": "wl_story_03_main",
          "title": "连接孤山与湖岸的经典堤道，藏着一个常被误解的名字",
          "story_type": "main_guide",
          "is_locked": false,
          "pack_id": "free_core",
          "verified_facts": [
            "白堤东起断桥，西至平湖秋月一带；唐代已有白沙堤。",
            "白居易治湖修筑的堤与今日白堤并非同一条；后人将白沙堤的名称与白居易联系起来。"
          ],
          "sources": [
            "https://www.hangzhou.gov.cn/module/download/downfile.jsp?classid=0&filename=73ceabdb016a4ce7b4955266d99fa3e4.pdf",
            "https://www.ccdi.gov.cn/lswhn/shijian/201902/t20190227_29393.html"
          ],
          "segments": [
            {
              "segment_id": "seg_wl03_01",
              "title": "第 1 节 · 两边都是水，步子更舒展",
              "duration_sec": 24,
              "oral_text": "走上白堤，左右两边都是西湖水，堤岸树木沿线铺开，走起来比山林小径舒展不少。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_03_01.mp3"
            },
            {
              "segment_id": "seg_wl03_02",
              "title": "第 2 节 · 白堤真不是白居易修的",
              "duration_sec": 38,
              "oral_text": "这里有个特别容易搞混的冷知识：白堤在唐代白居易来杭州之前就有了，当时叫“白沙堤”。白居易真正修筑的“白公堤”后来已不存，杭州人为纪念他，才把这道白沙堤喊成了白堤。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_03_02.mp3"
            },
            {
              "segment_id": "seg_wl03_03",
              "title": "第 3 节 · 堤尽头就是断桥",
              "duration_sec": 20,
              "oral_text": "沿着白堤一路向东走到底，就到了断桥残雪；如果想回孤山，随时也能折返。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_03_03.mp3"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "沿堤向东 → 去断桥残雪",
              "target_poi_id": "wl_04_duanqiao"
            },
            {
              "label": "回折孤山 → 回西泠印社",
              "target_scenic_id": "xiling_yinshe_hz",
              "target_poi_id": "poi_01_shemen"
            }
          ],
          "source_facts": [
            "白堤东起断桥、西接孤山平湖秋月一带，唐代即已存在，古称“白沙堤”。",
            "白居易任杭州刺史时所修的“白公堤”在钱塘门外，后人为纪念白居易才将白沙堤习惯称作白堤。"
          ]
        }
      ],
      "map_short_name": "白堤",
      "zone": "lake_central",
      "map_node": {},
      "adjacent_poi_ids": [
        "wl_04_duanqiao",
        "poi_01_shemen"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_wl03_1",
          "cue_keyword": "堤岸桃柳与湖面",
          "caption_15": "古称白沙堤，唐代就有了，非白居易所筑",
          "focus_hint": "边走边看堤岸两侧湖水、拱桥与行道树"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "看堤岸桃柳相间的景观与石拱桥轮廓，感受两侧里外西湖的开阔变化",
          "segments": [
            {
              "segment_id": "seg_wl03_01",
              "title": "第 1 节 · 两边都是水，步子更舒展",
              "duration_sec": 24,
              "oral_text": "走上白堤，左右两边都是西湖水，堤岸树木沿线铺开，走起来比山林小径舒展不少。"
            },
            {
              "segment_id": "seg_wl03_02",
              "title": "第 2 节 · 白堤真不是白居易修的",
              "duration_sec": 38,
              "oral_text": "这里有个特别容易搞混的冷知识：白堤在唐代白居易来杭州之前就有了，当时叫“白沙堤”。白居易真正修筑的“白公堤”后来已不存，杭州人为纪念他，才把这道白沙堤喊成了白堤。"
            },
            {
              "segment_id": "seg_wl03_03",
              "title": "第 3 节 · 堤尽头就是断桥",
              "duration_sec": 20,
              "oral_text": "沿着白堤一路向东走到底，就到了断桥残雪；如果想回孤山，随时也能折返。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看白堤堤道延伸方向与两侧湖景",
          "duration_sec": 26,
          "oral_text": "白堤古称白沙堤，唐代就已存在，并非白居易所修，而是后人为纪念白居易而得名。它连接孤山与断桥，全程平缓，是西湖散步最经典的堤道之一。"
        },
        "insider_tips": {
          "visual_anchor_hint": "留意堤上拱桥起伏与两侧水面反光变化",
          "duration_sec": 23,
          "oral_text": "看门道啦：白堤全程没有陡坡，但过拱桥时会有微微起伏，站在桥顶看两侧水面，能直观感受到里外湖区开阔度的差异。"
        }
      }
    },
    {
      "poi_id": "wl_01_xilingqiao",
      "scenic_id": "westlake_hangzhou_ext",
      "name": "西泠桥与孤山北麓",
      "aliases": [
        "西泠桥",
        "西林桥",
        "孤山路口",
        "北山街西泠桥段"
      ],
      "order_index": 10,
      "tier": "adjacent_full",
      "geo_fence": {
        "lat": 30.2533,
        "lng": 120.1384,
        "radius_m": 35
      },
      "one_line_highlight": "连接北山街与孤山的水上纽带，风月与文人掌故交汇处",
      "visual_anchor_hint": "站在桥头看里西湖与外西湖水面交汇，留意桥畔石栏与北山街梧桐树影",
      "cover_image_url": null,
      "detail_image_url": null,
      "storyline_tags": [
        "出社衔接",
        "诗词意象",
        "散步路线"
      ],
      "stories": [
        {
          "story_id": "wl_story_01_xilingqiao",
          "title": "连接北山街与孤山的水上纽带，风月与文人掌故交汇处",
          "story_type": "guide_oral",
          "is_locked": false,
          "pack_id": "westlake_adjacent_free",
          "verified_facts": [
            "西泠桥位于孤山西北侧，连接孤山与北山街，古称西林桥。",
            "历史上苏小小墓位于西泠桥畔，历代文人多有题咏。"
          ],
          "segments": [
            {
              "segment_id": "seg_wl01_01",
              "title": "第 1 节 · 桥头的风与水汽",
              "duration_sec": 24,
              "oral_text": "走到西泠桥头，风吹过来明显带点水汽。这座单孔石桥看着不高，却是连接北山街和孤山的一道关键分界线。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_01_01.mp3"
            },
            {
              "segment_id": "seg_wl01_02",
              "title": "第 2 节 · 一边风月，一边金石",
              "duration_sec": 36,
              "oral_text": "古时候这里叫西林桥，桥畔留着苏小小相关的掌故与文人题咏。一边是西湖风月，往前走几步就是金石气十足的西泠印社，雅和俗在这座桥头自然接上了。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_01_02.mp3"
            },
            {
              "segment_id": "seg_wl01_03",
              "title": "第 3 节 · 顺路往哪走",
              "duration_sec": 20,
              "oral_text": "站在桥上看一圈湖面，往东南去平湖秋月看开阔水面，往西走北山街则是岳王庙和曲院风荷。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_01_03.mp3"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "沿孤山向东 → 去平湖秋月",
              "target_poi_id": "wl_02_pinghuqiuyue"
            },
            {
              "label": "沿北山街向西 → 去岳王庙",
              "target_poi_id": "wl_05_yuewangmiao"
            }
          ],
          "source_facts": [
            "西泠桥位于孤山西北侧，连接孤山与北山街，古称“西林桥”。",
            "桥畔留有南齐苏小小墓相关传说与历代文人题咏，紧邻西泠印社与里外西湖水面交汇处。"
          ]
        }
      ],
      "map_short_name": "西泠桥",
      "zone": "gushan_beishan",
      "map_node": {},
      "adjacent_poi_ids": [
        "wl_02_pinghuqiuyue",
        "wl_05_yuewangmiao"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_wl01_1",
          "cue_keyword": "桥头水面交汇",
          "caption_15": "看两侧湖水宽窄与北山街梧桐树影",
          "focus_hint": "站在桥头对比里西湖与外西湖水面及桥畔石栏"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "站在桥头看里西湖与外西湖水面交汇，留意桥畔石栏与北山街梧桐树影",
          "segments": [
            {
              "segment_id": "seg_wl01_01",
              "title": "第 1 节 · 桥头的风与水汽",
              "duration_sec": 24,
              "oral_text": "走到西泠桥头，风吹过来明显带点水汽。这座单孔石桥看着不高，却是连接北山街和孤山的一道关键分界线。"
            },
            {
              "segment_id": "seg_wl01_02",
              "title": "第 2 节 · 一边风月，一边金石",
              "duration_sec": 36,
              "oral_text": "古时候这里叫西林桥，桥畔留着苏小小相关的掌故与文人题咏。一边是西湖风月，往前走几步就是金石气十足的西泠印社，雅和俗在这座桥头自然接上了。"
            },
            {
              "segment_id": "seg_wl01_03",
              "title": "第 3 节 · 顺路往哪走",
              "duration_sec": 20,
              "oral_text": "站在桥上看一圈湖面，往东南去平湖秋月看开阔水面，往西走北山街则是岳王庙和曲院风荷。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看西泠桥桥身、两侧湖水与北山街走向",
          "duration_sec": 26,
          "oral_text": "西泠桥古称西林桥，连着北山街与孤山。桥畔掌故与孤山文人气息交汇，往东接平湖秋月与白堤，往西通岳王庙和曲院风荷，是绝佳的路线分叉点。"
        },
        "insider_tips": {
          "visual_anchor_hint": "对比桥两侧水面静谧度，避开桥面中心拥挤处",
          "duration_sec": 24,
          "oral_text": "看门道啦：站在桥头别只盯着脚下走，抬头看一眼两侧水岸树影和远山高低差，就能体会孤山“岛而不孤、水路相通”的空间格局。"
        }
      }
    },
    {
      "poi_id": "wl_02_pinghuqiuyue",
      "scenic_id": "westlake_hangzhou_ext",
      "name": "平湖秋月",
      "aliases": [
        "平湖秋月御碑亭",
        "孤山东南角湖畔"
      ],
      "order_index": 11,
      "tier": "adjacent_full",
      "geo_fence": {
        "lat": 30.2518,
        "lng": 120.1455,
        "radius_m": 35
      },
      "one_line_highlight": "西湖十景之一，三面临水的开阔赏月与看湖平台",
      "visual_anchor_hint": "看临水挑出的观景平台、御碑亭以及正前方无遮挡的外西湖水面",
      "cover_image_url": null,
      "detail_image_url": null,
      "storyline_tags": [
        "西湖十景",
        "出社衔接",
        "湖景视野"
      ],
      "stories": [
        {
          "story_id": "wl_story_02_pinghuqiuyue",
          "title": "西湖十景之一，三面临水的开阔赏月与看湖平台",
          "story_type": "guide_oral",
          "is_locked": false,
          "pack_id": "westlake_adjacent_free",
          "verified_facts": [
            "平湖秋月位于孤山东南角、白堤西端，为南宋以来“西湖十景”之一。",
            "现址建筑与御碑亭形成于清代，特点是临水而建、视野无遮挡。"
          ],
          "segments": [
            {
              "segment_id": "seg_wl02_01",
              "title": "第 1 节 · 视野一下子敞亮了",
              "duration_sec": 24,
              "oral_text": "从孤山树荫走出来，来到平湖秋月，眼前一下子从山林石壁切换成了一整片铺开的外西湖水。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_02_01.mp3"
            },
            {
              "segment_id": "seg_wl02_02",
              "title": "第 2 节 · 为什么这里看湖最舒展？",
              "duration_sec": 34,
              "oral_text": "这里最妙的地方在于平台直接探进水里，面前几乎没有树木遮挡。古人挑中这儿赏秋月，图的就是水天一色；哪怕白天过来吹风，也是孤山沿线最敞亮的观景台。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_02_02.mp3"
            },
            {
              "segment_id": "seg_wl02_03",
              "title": "第 3 节 · 顺路踏上白堤",
              "duration_sec": 20,
              "oral_text": "看够了开阔湖面，往前一步就踏上白堤了，咱们顺着堤岸往断桥方向走走看。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_02_03.mp3"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "向前踏上堤道 → 去白堤",
              "target_poi_id": "wl_03_baidi"
            },
            {
              "label": "往孤山腹地走 → 去孤山与放鹤亭",
              "target_poi_id": "wl_13_gushanzhongxin"
            }
          ],
          "source_facts": [
            "平湖秋月位于孤山东南角、白堤西端，为南宋以来“西湖十景”之一。",
            "现址临水平台与御碑亭形成于清代，三面临水、视野开阔，是观赏外西湖湖面与月色的经典地点。"
          ]
        }
      ],
      "map_short_name": "平湖秋月",
      "zone": "lake_central",
      "map_node": {},
      "adjacent_poi_ids": [
        "wl_03_baidi",
        "wl_13_gushanzhongxin"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_wl02_1",
          "cue_keyword": "临水观景平台",
          "caption_15": "平台探进水里，眼前几乎没有树枝遮挡",
          "focus_hint": "走到临水护栏前缘，远望外西湖开阔水面与远山"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "看临水挑出的观景平台、御碑亭以及正前方无遮挡的外西湖水面",
          "segments": [
            {
              "segment_id": "seg_wl02_01",
              "title": "第 1 节 · 视野一下子敞亮了",
              "duration_sec": 24,
              "oral_text": "从孤山树荫走出来，来到平湖秋月，眼前一下子从山林石壁切换成了一整片铺开的外西湖水。"
            },
            {
              "segment_id": "seg_wl02_02",
              "title": "第 2 节 · 为什么这里看湖最舒展？",
              "duration_sec": 34,
              "oral_text": "这里最妙的地方在于平台直接探进水里，面前几乎没有树木遮挡。古人挑中这儿赏秋月，图的就是水天一色；哪怕白天过来吹风，也是孤山沿线最敞亮的观景台。"
            },
            {
              "segment_id": "seg_wl02_03",
              "title": "第 3 节 · 顺路踏上白堤",
              "duration_sec": 20,
              "oral_text": "看够了开阔湖面，往前一步就踏上白堤了，咱们顺着堤岸往断桥方向走走看。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看临水观景平台与正前方开阔湖面",
          "duration_sec": 25,
          "oral_text": "平湖秋月在孤山东南角、白堤西端，是南宋以来的西湖十景之一。临水平台视野无遮挡，白天看湖波晃动、傍晚吹风看远山都很舒服，往前就是白堤。"
        },
        "insider_tips": {
          "visual_anchor_hint": "留意平台与湖面之间的低矮亲水高差",
          "duration_sec": 23,
          "oral_text": "看门道啦：很多观景台建得高高在上，平湖秋月却把平台压得很低，几乎贴着水面，人与湖水的距离感一下拉近了。"
        }
      }
    },
    {
      "poi_id": "wl_04_duanqiao",
      "scenic_id": "westlake_hangzhou_ext",
      "name": "断桥残雪",
      "aliases": [
        "断桥",
        "断桥边",
        "白堤东端"
      ],
      "order_index": 13,
      "tier": "adjacent_full",
      "geo_fence": {
        "lat": 30.2569,
        "lng": 120.1514,
        "radius_m": 35
      },
      "one_line_highlight": "白堤东端标志性石拱桥，兼具湖山视角与民间传说",
      "visual_anchor_hint": "看单孔石拱桥桥身与亭榭题刻，往西望白堤孤山、往东接湖滨方向",
      "cover_image_url": null,
      "detail_image_url": null,
      "storyline_tags": [
        "西湖十景",
        "出社衔接",
        "地标打卡"
      ],
      "stories": [
        {
          "story_id": "wl_story_04_duanqiao",
          "title": "白堤东端标志性石拱桥，兼具湖山视角与民间传说",
          "story_type": "guide_oral",
          "is_locked": false,
          "pack_id": "westlake_adjacent_free",
          "verified_facts": [
            "断桥位于白堤东端，是西湖著名桥梁与“西湖十景”之一。",
            "历史上关于“断桥”名称有冬日雪融后桥面若隐若现、古时堤桥衔接形态等多种说法，民间传说中亦常与白娘子故事关联。"
          ],
          "segments": [
            {
              "segment_id": "seg_wl04_01",
              "title": "第 1 节 · 认得最快的西湖地标",
              "duration_sec": 22,
              "oral_text": "走到白堤东端就到了断桥，这里人流比孤山热闹不少，也是很多人来西湖认得最快的一座桥。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_04_01.mp3"
            },
            {
              "segment_id": "seg_wl04_02",
              "title": "第 2 节 · 残雪意象与枢纽位置",
              "duration_sec": 34,
              "oral_text": "断桥既是西湖十景之一，也卡在白堤、孤山与湖滨的交界处。雪后阳面先融、远望似断非断是“残雪”之名的由来，站在这儿也最方便定下一步往湖滨还是往湖心走。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_04_02.mp3"
            },
            {
              "segment_id": "seg_wl04_03",
              "title": "第 3 节 · 下一步怎么选",
              "duration_sec": 20,
              "oral_text": "往南沿湖岸走是湖滨与柳浪闻莺，可按现场码头信息乘船前往三潭印月，咱们挑顺路的方向继续逛。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_04_03.mp3"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "沿东岸向南 → 去湖滨与音乐喷泉",
              "target_poi_id": "wl_11_hubin"
            },
            {
              "label": "按现场码头信息乘船去湖心 → 去三潭印月",
              "target_poi_id": "wl_07_santan"
            }
          ],
          "source_facts": [
            "断桥位于白堤东端，为南宋以来“西湖十景”之一。",
            "冬日雪后桥面阳面先融、阴面尚存白雪，远望似断非断，民间传说中亦常与白娘子故事相联。"
          ]
        }
      ],
      "map_short_name": "断桥",
      "zone": "lake_central",
      "map_node": {},
      "adjacent_poi_ids": [
        "wl_11_hubin",
        "wl_07_santan"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_wl04_1",
          "cue_keyword": "单孔石拱桥与亭榭",
          "caption_15": "往西接白堤孤山，往东接湖滨市区",
          "focus_hint": "从桥侧看单孔石拱桥轮廓与东西两侧动线分叉"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "看单孔石拱桥桥身与亭榭题刻，往西望白堤孤山、往东接湖滨方向",
          "segments": [
            {
              "segment_id": "seg_wl04_01",
              "title": "第 1 节 · 认得最快的西湖地标",
              "duration_sec": 22,
              "oral_text": "走到白堤东端就到了断桥，这里人流比孤山热闹不少，也是很多人来西湖认得最快的一座桥。"
            },
            {
              "segment_id": "seg_wl04_02",
              "title": "第 2 节 · 残雪意象与枢纽位置",
              "duration_sec": 34,
              "oral_text": "断桥既是西湖十景之一，也卡在白堤、孤山与湖滨的交界处。雪后阳面先融、远望似断非断是“残雪”之名的由来，站在这儿也最方便定下一步往湖滨还是往湖心走。"
            },
            {
              "segment_id": "seg_wl04_03",
              "title": "第 3 节 · 下一步怎么选",
              "duration_sec": 20,
              "oral_text": "往南沿湖岸走是湖滨与柳浪闻莺，可按现场码头信息乘船前往三潭印月，咱们挑顺路的方向继续逛。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看断桥桥身与东西两侧连接方向",
          "duration_sec": 25,
          "oral_text": "断桥在白堤东端，是西湖十景之一。雪后桥面阳面融雪、阴面留白，远望似断非断；它同时连着白堤孤山与东岸湖滨，是西湖散步的重要分叉点。"
        },
        "insider_tips": {
          "visual_anchor_hint": "从桥侧稍退几步观察拱桥与湖岸线构图",
          "duration_sec": 23,
          "oral_text": "看门道啦：断桥桥面人多时别站在正中堵路，往侧边退两步看单孔拱桥弧线和湖岸线，画面会干净很多。"
        }
      }
    },
    {
      "poi_id": "wl_05_yuewangmiao",
      "scenic_id": "westlake_hangzhou_ext",
      "name": "岳王庙",
      "aliases": [
        "岳庙",
        "岳飞庙",
        "北山街岳庙"
      ],
      "order_index": 14,
      "tier": "adjacent_full",
      "geo_fence": {
        "lat": 30.2529,
        "lng": 120.1332,
        "radius_m": 45
      },
      "one_line_highlight": "北山街西段红墙古建，纪念南宋抗金名将岳飞的历史地标",
      "visual_anchor_hint": "看北山街西段红墙碧瓦的岳王庙正门与庭院古柏格局",
      "cover_image_url": null,
      "detail_image_url": null,
      "storyline_tags": [
        "北山路连游",
        "历史人文",
        "出社衔接"
      ],
      "stories": [
        {
          "story_id": "wl_story_05_yuewangmiao",
          "title": "北山街西段红墙古建，纪念南宋抗金名将岳飞的历史地标",
          "story_type": "guide_oral",
          "is_locked": false,
          "pack_id": "westlake_adjacent_free",
          "verified_facts": [
            "岳王庙始建于南宋嘉定十四年（1221年），为纪念南宋抗金名将岳飞而建。",
            "岳王庙位于西湖西北角北山街西段，是杭州重要的历史人文纪念场所。"
          ],
          "segments": [
            {
              "segment_id": "seg_wl05_01",
              "title": "第 1 节 · 从孤山雅致切到历史厚重",
              "duration_sec": 24,
              "oral_text": "沿着北山街往西走过西泠桥，不远就能看到红墙古建的岳王庙，这一站的气质沉稳厚重不少。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_05_01.mp3"
            },
            {
              "segment_id": "seg_wl05_02",
              "title": "第 2 节 · 纪念岳飞的南宋地标",
              "duration_sec": 34,
              "oral_text": "岳王庙始建于南宋，为纪念岳飞而建。和孤山偏重书画金石的文人雅致不同，这里让人更直接地感受到南宋历史的风骨与家国记忆。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_05_02.mp3"
            },
            {
              "segment_id": "seg_wl05_03",
              "title": "第 3 节 · 过街或向南继续走",
              "duration_sec": 20,
              "oral_text": "逛完岳王庙，往南一带就是曲院风荷与苏堤北端，也可以过桥回西泠印社继续听。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_05_03.mp3"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "向南步行 → 去曲院风荷",
              "target_poi_id": "wl_06_quyuanfenghe"
            },
            {
              "label": "向东过桥 → 回西泠桥与孤山",
              "target_poi_id": "wl_01_xilingqiao"
            }
          ],
          "source_facts": [
            "岳王庙始建于南宋嘉定十四年（1221年），为纪念南宋抗金名将岳飞而建。",
            "位于北山街西段，与西泠桥、孤山隔水相望，是杭州重要的历史纪念地标。"
          ]
        }
      ],
      "map_short_name": "岳王庙",
      "zone": "gushan_beishan",
      "map_node": {},
      "adjacent_poi_ids": [
        "wl_06_quyuanfenghe",
        "wl_01_xilingqiao"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_wl05_1",
          "cue_keyword": "北山街红墙古建",
          "caption_15": "南宋纪念地标，与孤山雅集气质截然不同",
          "focus_hint": "看北山街西段红墙古建门庭与周边林木"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "看北山街西段红墙碧瓦的岳王庙正门与庭院古柏格局",
          "segments": [
            {
              "segment_id": "seg_wl05_01",
              "title": "第 1 节 · 从孤山雅致切到历史厚重",
              "duration_sec": 24,
              "oral_text": "沿着北山街往西走过西泠桥，不远就能看到红墙古建的岳王庙，这一站的气质沉稳厚重不少。"
            },
            {
              "segment_id": "seg_wl05_02",
              "title": "第 2 节 · 纪念岳飞的南宋地标",
              "duration_sec": 34,
              "oral_text": "岳王庙始建于南宋，为纪念岳飞而建。和孤山偏重书画金石的文人雅致不同，这里让人更直接地感受到南宋历史的风骨与家国记忆。"
            },
            {
              "segment_id": "seg_wl05_03",
              "title": "第 3 节 · 过街或向南继续走",
              "duration_sec": 20,
              "oral_text": "逛完岳王庙，往南一带就是曲院风荷与苏堤北端，也可以过桥回西泠印社继续听。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看北山街西段岳王庙红墙门庭",
          "duration_sec": 25,
          "oral_text": "岳王庙在北山街西段，始建于南宋，是纪念岳飞的历史地标。从西泠桥往西走几分钟即达，南侧紧邻曲院风荷与苏堤北端，动线衔接顺畅。"
        },
        "insider_tips": {
          "visual_anchor_hint": "留意北山街西段由湖岸散步转向历史街区的氛围变化",
          "duration_sec": 22,
          "oral_text": "看门道啦：北山街是一条很有层次的路，东段接断桥白堤偏浪漫，西段靠近岳庙和曲院风荷更显历史与水乡交融。"
        }
      }
    },
    {
      "poi_id": "wl_06_quyuanfenghe",
      "scenic_id": "westlake_hangzhou_ext",
      "name": "曲院风荷",
      "aliases": [
        "曲院",
        "风荷",
        "西里湖水榭"
      ],
      "order_index": 15,
      "tier": "adjacent_full",
      "geo_fence": {
        "lat": 30.2515,
        "lng": 120.1312,
        "radius_m": 50
      },
      "one_line_highlight": "西湖十景之一，由南宋官家酿酒旧址演变为水榭赏荷胜地",
      "visual_anchor_hint": "看连通西里湖的曲桥水榭、亲水平台与池塘荷叶景致",
      "cover_image_url": null,
      "detail_image_url": null,
      "storyline_tags": [
        "西湖十景",
        "北山路连游",
        "水景漫步"
      ],
      "stories": [
        {
          "story_id": "wl_story_06_quyuanfenghe",
          "title": "西湖十景之一，由南宋官家酿酒旧址演变为水榭赏荷胜地",
          "story_type": "guide_oral",
          "is_locked": false,
          "pack_id": "westlake_adjacent_free",
          "verified_facts": [
            "曲院风荷为“西湖十景”之一，南宋时原为官家酿酒作坊“曲院”所在，附近多荷池。",
            "现今园区连通西里湖，以水榭、曲桥和荷塘景观为特色。"
          ],
          "segments": [
            {
              "segment_id": "seg_wl06_01",
              "title": "第 1 节 · 水榭与树荫铺开",
              "duration_sec": 22,
              "oral_text": "走到曲院风荷，水岸连廊和西里湖水面一下子铺开，树荫多、水景丰富，走起来很惬意。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_06_01.mp3"
            },
            {
              "segment_id": "seg_wl06_02",
              "title": "第 2 节 · “曲院”其实是酿酒作坊旧址",
              "duration_sec": 36,
              "oral_text": "很多人以为“曲院”是指弯曲的院子，其实南宋时这里曾有官家酿酒作坊“曲院”，周边又连着荷池；后来景致演变，酒香与荷风交织，成了西湖十景之一。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_06_02.mp3"
            },
            {
              "segment_id": "seg_wl06_03",
              "title": "第 3 节 · 往南接上苏堤",
              "duration_sec": 20,
              "oral_text": "在曲院风荷歇够了，顺着往南走就能接上苏堤北端，继续往西湖南线推进。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_06_03.mp3"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "向南接长堤 → 去苏堤春晓",
              "target_poi_id": "wl_08_sudi"
            },
            {
              "label": "向北回走 → 去岳王庙",
              "target_poi_id": "wl_05_yuewangmiao"
            }
          ],
          "source_facts": [
            "曲院风荷为“西湖十景”之一，南宋时原为官家酿酒作坊“曲院”所在，周边连有荷池。",
            "现今园区连通西里湖，以水榭、曲桥、亲水栈道与荷塘景观为特色，紧邻苏堤北端。"
          ]
        }
      ],
      "map_short_name": "曲院风荷",
      "zone": "gushan_beishan",
      "map_node": {},
      "adjacent_poi_ids": [
        "wl_08_sudi",
        "wl_05_yuewangmiao"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_wl06_1",
          "cue_keyword": "西里湖水榭与荷池",
          "caption_15": "“曲院”原是南宋酿酒作坊，后来演变为赏荷名景",
          "focus_hint": "看连通西里湖的水榭连廊、曲桥与荷塘水景"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "看连通西里湖的曲桥水榭、亲水平台与池塘荷叶景致",
          "segments": [
            {
              "segment_id": "seg_wl06_01",
              "title": "第 1 节 · 水榭与树荫铺开",
              "duration_sec": 22,
              "oral_text": "走到曲院风荷，水岸连廊和西里湖水面一下子铺开，树荫多、水景丰富，走起来很惬意。"
            },
            {
              "segment_id": "seg_wl06_02",
              "title": "第 2 节 · “曲院”其实是酿酒作坊旧址",
              "duration_sec": 36,
              "oral_text": "很多人以为“曲院”是指弯曲的院子，其实南宋时这里曾有官家酿酒作坊“曲院”，周边又连着荷池；后来景致演变，酒香与荷风交织，成了西湖十景之一。"
            },
            {
              "segment_id": "seg_wl06_03",
              "title": "第 3 节 · 往南接上苏堤",
              "duration_sec": 20,
              "oral_text": "在曲院风荷歇够了，顺着往南走就能接上苏堤北端，继续往西湖南线推进。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看西里湖水榭曲桥与荷塘景观",
          "duration_sec": 25,
          "oral_text": "曲院风荷是西湖十景之一，南宋原为官家酿酒作坊“曲院”，后与周边荷池景致融合而成。园区连通西里湖，水榭曲桥多，往南可直接接上苏堤。"
        },
        "insider_tips": {
          "visual_anchor_hint": "留意水榭亲水平台与西里湖水面的开阔衔接",
          "duration_sec": 22,
          "oral_text": "看门道啦：这里不仅适合夏天看荷花，平时沿西里湖亲水步道走一走，视野开阔且紧邻苏堤北端，是串联北线与西线的过渡节点。"
        }
      }
    },
    {
      "poi_id": "wl_07_santan",
      "scenic_id": "westlake_hangzhou_ext",
      "name": "三潭印月",
      "aliases": [
        "三潭印月（小瀛洲）",
        "小瀛洲",
        "湖心三塔"
      ],
      "order_index": 16,
      "tier": "quick_summary",
      "geo_fence": {
        "lat": 30.2395,
        "lng": 120.1415,
        "radius_m": 60
      },
      "one_line_highlight": "一元纸币背面图案中的西湖景致，湖中有岛的江南水景奇观",
      "visual_anchor_hint": "看南湖水面三座葫芦形石塔，以及岛上“湖中有岛、岛中有湖”的田字形水景",
      "cover_image_url": null,
      "detail_image_url": null,
      "storyline_tags": [
        "西湖十景",
        "经典必看",
        "建筑巧思"
      ],
      "stories": [
        {
          "story_id": "wl_story_07_santan",
          "title": "一元纸币背面图案中的西湖景致，湖中有岛的江南水景奇观",
          "story_type": "quick_summary",
          "is_locked": false,
          "pack_id": "westlake_classic_pack",
          "verified_facts": [
            "三潭印月位于西湖中部偏南的小瀛洲及南侧湖面，北宋苏轼疏浚西湖时曾立三塔作为湖界标志，现存三座石塔为明天启元年（1621年）重建。",
            "每座石塔塔身中空，开有五个小圆孔；第五套人民币一元纸币背面图案取景于此。"
          ],
          "segments": [
            {
              "segment_id": "seg_wl07_01",
              "title": "第 1 节 · 一元纸币背面的经典画面",
              "duration_sec": 24,
              "oral_text": "乘船登上小瀛洲，走到南侧湖面边，眼前这三座葫芦形小石塔，就是第五套人民币一元纸币背面的取景原型。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_07_01.mp3"
            },
            {
              "segment_id": "seg_wl07_02",
              "title": "第 2 节 · 石塔五孔与“湖中有岛”",
              "duration_sec": 36,
              "oral_text": "现存石塔建于明代，塔身中空、每座开了五个小圆孔，传统习俗中夜间点烛映月别有韵味；更巧的是岛内水系把陆地分隔出“湖中有岛、岛中有湖”的层次。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            },
            {
              "segment_id": "seg_wl07_03",
              "title": "第 3 节 · 乘船靠岸后的下一站",
              "duration_sec": 20,
              "oral_text": "逛完湖心岛，乘船可往湖滨、花港或苏堤方向衔接，继续西湖半日或一日游。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            }
          ],
          "follow_up_hooks": [
            {
              "label": "衔接长堤线 → 去苏堤春晓",
              "target_poi_id": "wl_08_sudi"
            },
            {
              "label": "去西湖南岸 → 去雷峰夕照与南屏晚钟",
              "target_poi_id": "wl_10_leifengta"
            }
          ],
          "source_facts": [
            "三潭印月位于西湖中部偏南的小瀛洲及南侧湖面，现存三座石塔为明天启元年（1621年）重建。",
            "每座石塔塔身中空、开有五个小圆孔；第五套人民币一元纸币背面图案取景于此，岛内形成“湖中有岛、岛中有湖”格局。"
          ]
        }
      ],
      "map_short_name": "三潭印月",
      "zone": "lake_central",
      "map_node": {},
      "adjacent_poi_ids": [
        "wl_08_sudi",
        "wl_10_leifengta"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_wl07_1",
          "cue_keyword": "湖面三座葫芦形石塔",
          "caption_15": "一元纸币背面同款机位，岛内藏着“湖中有岛”",
          "focus_hint": "看南湖水面三座石塔与岛内九曲桥水系格局"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "看南湖水面三座葫芦形石塔，以及岛上“湖中有岛、岛中有湖”的田字形水景",
          "segments": [
            {
              "segment_id": "seg_wl07_01",
              "title": "第 1 节 · 一元纸币背面的经典画面",
              "duration_sec": 24,
              "oral_text": "乘船登上小瀛洲，走到南侧湖面边，眼前这三座葫芦形小石塔，就是第五套人民币一元纸币背面的取景原型。"
            },
            {
              "segment_id": "seg_wl07_02",
              "title": "第 2 节 · 石塔五孔与“湖中有岛”",
              "duration_sec": 36,
              "oral_text": "现存石塔建于明代，塔身中空、每座开了五个小圆孔，传统习俗中夜间点烛映月别有韵味；更巧的是岛内水系把陆地分隔出“湖中有岛、岛中有湖”的层次。"
            },
            {
              "segment_id": "seg_wl07_03",
              "title": "第 3 节 · 乘船靠岸后的下一站",
              "duration_sec": 20,
              "oral_text": "逛完湖心岛，乘船可往湖滨、花港或苏堤方向衔接，继续西湖半日或一日游。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看湖面三座石塔与岛内水系桥廊",
          "duration_sec": 26,
          "oral_text": "三潭印月在一元人民币背面出现过，现存三座石塔为明代重建，塔身各开五孔。岛上不仅能看三塔，还有“湖中有岛、岛中有湖”的叠景水系，需乘船登岛。"
        },
        "insider_tips": {
          "visual_anchor_hint": "观察岛内水池与外湖水面的高低与分隔方式",
          "duration_sec": 24,
          "oral_text": "看门道啦：登岛后别只盯着湖面三座塔拍照，走一走岛内小桥，感受内池与外湖相互嵌套的造景逻辑，这正是小瀛洲独有的空间趣味。"
        }
      }
    },
    {
      "poi_id": "wl_08_sudi",
      "scenic_id": "westlake_hangzhou_ext",
      "name": "苏堤春晓",
      "aliases": [
        "苏堤",
        "苏公堤",
        "苏堤六桥"
      ],
      "order_index": 17,
      "tier": "quick_summary",
      "geo_fence": {
        "lat": 30.241,
        "lng": 120.1358,
        "radius_m": 50
      },
      "one_line_highlight": "苏东坡疏浚西湖淤泥筑成的南北长堤，串联西湖南北精华",
      "visual_anchor_hint": "看贯穿西湖南北的绿荫长堤与映波、锁澜、望山、压堤、东浦、跨虹六座石拱桥",
      "cover_image_url": null,
      "detail_image_url": null,
      "storyline_tags": [
        "西湖十景",
        "经典动线",
        "水利历史"
      ],
      "stories": [
        {
          "story_id": "wl_story_08_sudi",
          "title": "苏东坡疏浚西湖淤泥筑成的南北长堤，串联西湖南北精华",
          "story_type": "quick_summary",
          "is_locked": false,
          "pack_id": "westlake_classic_pack",
          "verified_facts": [
            "苏堤南起南屏山麓、北至栖霞岭下，全长近2.8公里，北宋元祐年间苏轼任杭州知州时用疏浚西湖的淤泥筑成。",
            "苏堤自南向北依次有映波、锁澜、望山、压堤、东浦、跨虹六座石拱桥。"
          ],
          "segments": [
            {
              "segment_id": "seg_wl08_01",
              "title": "第 1 节 · 纵贯西湖南北的绿荫长堤",
              "duration_sec": 22,
              "oral_text": "走上苏堤，近2.8公里的南北长堤把西湖分成东西两片，堤上六座石拱桥各有名字，一路绿树成荫。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_08_01.mp3"
            },
            {
              "segment_id": "seg_wl08_02",
              "title": "第 2 节 · 苏东坡疏浚淤泥的实用智慧",
              "duration_sec": 34,
              "oral_text": "苏堤是实实在在由苏东坡主持筑成的，排在西湖十景之首。当年疏浚西湖挖出淤泥和葑草，顺势堆筑成长堤，既治了湖又通了路，至今仍是西湖核心动线。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            },
            {
              "segment_id": "seg_wl08_03",
              "title": "第 3 节 · 往南接花港观鱼与雷峰塔",
              "duration_sec": 20,
              "oral_text": "苏堤走起来有一定长度，体力刚好就接着逛，累了也可以搭配电瓶车或向南去花港观鱼歇脚。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            }
          ],
          "follow_up_hooks": [
            {
              "label": "去苏堤南端 → 去花港观鱼",
              "target_poi_id": "wl_09_huagang"
            },
            {
              "label": "向南偏东 → 去雷峰夕照与南屏晚钟",
              "target_poi_id": "wl_10_leifengta"
            }
          ],
          "source_facts": [
            "苏堤南起南屏山麓、北至栖霞岭下，全长近2.8公里，北宋元祐年间苏轼任杭州知州时用疏浚西湖的淤泥筑成。",
            "苏堤自南向北依次有映波、锁澜、望山、压堤、东浦、跨虹六座石拱桥，为“西湖十景”之首。"
          ]
        }
      ],
      "map_short_name": "苏堤",
      "zone": "lake_central",
      "map_node": {},
      "adjacent_poi_ids": [
        "wl_09_huagang",
        "wl_10_leifengta"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_wl08_1",
          "cue_keyword": "南北长堤与六座石拱桥",
          "caption_15": "苏东坡疏浚淤泥筑成，全长近2.8公里配六桥",
          "focus_hint": "看绿荫长堤延伸方向与石拱桥桥洞视线"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "看贯穿西湖南北的绿荫长堤与映波、锁澜、望山、压堤、东浦、跨虹六座石拱桥",
          "segments": [
            {
              "segment_id": "seg_wl08_01",
              "title": "第 1 节 · 纵贯西湖南北的绿荫长堤",
              "duration_sec": 22,
              "oral_text": "走上苏堤，近2.8公里的南北长堤把西湖分成东西两片，堤上六座石拱桥各有名字，一路绿树成荫。"
            },
            {
              "segment_id": "seg_wl08_02",
              "title": "第 2 节 · 苏东坡疏浚淤泥的实用智慧",
              "duration_sec": 34,
              "oral_text": "苏堤是实实在在由苏东坡主持筑成的，排在西湖十景之首。当年疏浚西湖挖出淤泥和葑草，顺势堆筑成长堤，既治了湖又通了路，至今仍是西湖核心动线。"
            },
            {
              "segment_id": "seg_wl08_03",
              "title": "第 3 节 · 往南接花港观鱼与雷峰塔",
              "duration_sec": 20,
              "oral_text": "苏堤走起来有一定长度，体力刚好就接着逛，累了也可以搭配电瓶车或向南去花港观鱼歇脚。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看长堤延伸与六座石拱桥轮廓",
          "duration_sec": 25,
          "oral_text": "苏堤全长近2.8公里，是北宋苏轼疏浚西湖淤泥筑成的南北长堤，位列西湖十景之首。堤上有六座石拱桥，南端紧邻花港观鱼，步行或乘观光车都很经典。"
        },
        "insider_tips": {
          "visual_anchor_hint": "留意六座石拱桥桥名与两侧湖面视野切换",
          "duration_sec": 23,
          "oral_text": "看门道啦：苏堤六桥从南到北依次是映波、锁澜、望山、压堤、东浦、跨虹，走过每一座桥时抬头看一眼桥名和两侧湖面，长路就不会觉得单调。"
        }
      }
    },
    {
      "poi_id": "wl_09_huagang",
      "scenic_id": "westlake_hangzhou_ext",
      "name": "花港观鱼",
      "aliases": [
        "花港",
        "红鱼池",
        "苏堤南端"
      ],
      "order_index": 18,
      "tier": "quick_summary",
      "geo_fence": {
        "lat": 30.2335,
        "lng": 120.1352,
        "radius_m": 45
      },
      "one_line_highlight": "西湖十景之一，位于苏堤南端与西里湖交界处的林水园林",
      "visual_anchor_hint": "看红鱼池畔成群游弋的红鲤、翠绿草坪与临水亭榭",
      "cover_image_url": null,
      "detail_image_url": null,
      "storyline_tags": [
        "西湖十景",
        "休闲园林",
        "南线连游"
      ],
      "stories": [
        {
          "story_id": "wl_story_09_huagang",
          "title": "西湖十景之一，位于苏堤南端与西里湖交界处的林水园林",
          "story_type": "quick_summary",
          "is_locked": false,
          "pack_id": "westlake_classic_pack",
          "verified_facts": [
            "花港观鱼位于苏堤南端、西里湖与小南湖之间，为“西湖十景”之一。",
            "园内红鱼池历史悠久，池中红鲤成群是极具辨识度的游览画面。"
          ],
          "segments": [
            {
              "segment_id": "seg_wl09_01",
              "title": "第 1 节 · 苏堤南端的歇脚园林",
              "duration_sec": 22,
              "oral_text": "走到苏堤南端附近，就到了花港观鱼。这里草坪开阔、树荫浓密，特别适合走完长堤后停下来歇歇腿。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_09_01.mp3"
            },
            {
              "segment_id": "seg_wl09_02",
              "title": "第 2 节 · 红鱼池与西湖十景渊源",
              "duration_sec": 32,
              "oral_text": "花港观鱼也是南宋以来的西湖十景之一，园内红鱼池里成群的红鲤鱼很有辨识度。水面、草坪和林木交织，氛围轻松自然。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            },
            {
              "segment_id": "seg_wl09_03",
              "title": "第 3 节 · 往东接雷峰塔",
              "duration_sec": 18,
              "oral_text": "在草坪边吹吹风，往东走几步就是夕照山上的雷峰塔和净慈寺。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            }
          ],
          "follow_up_hooks": [
            {
              "label": "向东步行 → 去雷峰夕照与南屏晚钟",
              "target_poi_id": "wl_10_leifengta"
            },
            {
              "label": "沿堤北上 → 回苏堤春晓",
              "target_poi_id": "wl_08_sudi"
            }
          ],
          "source_facts": [
            "花港观鱼位于苏堤南端、西里湖与小南湖之间，为南宋以来“西湖十景”之一。",
            "园内红鱼池历史悠久，池中红鲤成群，配以开阔草坪与林木，适合散步歇脚。"
          ]
        }
      ],
      "map_short_name": "花港观鱼",
      "zone": "lake_central",
      "map_node": {},
      "adjacent_poi_ids": [
        "wl_10_leifengta",
        "wl_08_sudi"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_wl09_1",
          "cue_keyword": "红鱼池与开阔草坪",
          "caption_15": "苏堤南端林水园林，红鱼池边看红鲤游弋",
          "focus_hint": "低头看红鱼池水下红鲤，抬头看草坪与林荫"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "看红鱼池畔成群游弋的红鲤、翠绿草坪与临水亭榭",
          "segments": [
            {
              "segment_id": "seg_wl09_01",
              "title": "第 1 节 · 苏堤南端的歇脚园林",
              "duration_sec": 22,
              "oral_text": "走到苏堤南端附近，就到了花港观鱼。这里草坪开阔、树荫浓密，特别适合走完长堤后停下来歇歇腿。"
            },
            {
              "segment_id": "seg_wl09_02",
              "title": "第 2 节 · 红鱼池与西湖十景渊源",
              "duration_sec": 32,
              "oral_text": "花港观鱼也是南宋以来的西湖十景之一，园内红鱼池里成群的红鲤鱼很有辨识度。水面、草坪和林木交织，氛围轻松自然。"
            },
            {
              "segment_id": "seg_wl09_03",
              "title": "第 3 节 · 往东接雷峰塔",
              "duration_sec": 18,
              "oral_text": "在草坪边吹吹风，往东走几步就是夕照山上的雷峰塔和净慈寺。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看红鱼池红鲤与园内开阔草坪",
          "duration_sec": 24,
          "oral_text": "花港观鱼在苏堤南端，是西湖十景之一。园内有红鱼池和开阔草坪、林木，适合在走苏堤或逛西湖南线时停下来观鱼歇脚，往东可接雷峰塔。"
        },
        "insider_tips": {
          "visual_anchor_hint": "留意草坪开阔感与水池边缘的层次变化",
          "duration_sec": 22,
          "oral_text": "看门道啦：西湖很多点位偏重临水廊道或山林石刻，花港观鱼难得留出了一片开阔草坪与水池结合的空间，视觉上特别透气。"
        }
      }
    },
    {
      "poi_id": "wl_10_leifengta",
      "scenic_id": "westlake_hangzhou_ext",
      "name": "雷峰夕照与南屏晚钟",
      "aliases": [
        "雷峰塔",
        "雷峰夕照",
        "净慈寺",
        "南屏晚钟"
      ],
      "order_index": 19,
      "tier": "quick_summary",
      "geo_fence": {
        "lat": 30.2312,
        "lng": 120.1485,
        "radius_m": 45
      },
      "one_line_highlight": "西湖南岸标志性地标，古塔遗址与夕阳湖景同框",
      "visual_anchor_hint": "夕照山顶的八面五层阁楼式新塔与底层原塔砖遗址保护罩，对面即净慈寺山门",
      "cover_image_url": null,
      "detail_image_url": null,
      "storyline_tags": [
        "西湖十景",
        "建筑地标"
      ],
      "stories": [
        {
          "story_id": "wl_story_10_leifengta",
          "title": "西湖南岸标志性地标，古塔遗址与夕阳湖景同框",
          "story_type": "quick_summary",
          "is_locked": false,
          "pack_id": "westlake_classic_pack",
          "verified_facts": [
            "原雷峰塔建于北宋太平兴国二年（977年），由吴越国王钱俶所建；1924年旧塔倒塌，2002年在原址上建成新塔并保留底层古塔遗址。"
          ],
          "segments": [
            {
              "segment_id": "seg_wl10_01",
              "title": "第 1 节 · 西湖南岸的醒目的地标",
              "duration_sec": 22,
              "oral_text": "走到西湖南岸夕照山，这座塔一眼就能认出来，和北岸的孤山、西泠印社刚好隔湖相对。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_10_01.mp3"
            },
            {
              "segment_id": "seg_wl10_02",
              "title": "第 2 节 · 遗址保护罩与吴越渊源",
              "duration_sec": 36,
              "oral_text": "原雷峰塔建于北宋初年，由吴越国王钱俶所建，1924年倒塌；如今的新塔建在原址上，像保护罩一样把底层古塔遗址留存下来。傍晚看夕阳洒向湖面，对面就是南屏山麓的净慈寺。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            },
            {
              "segment_id": "seg_wl10_03",
              "title": "第 3 节 · 顺路衔接东南湖岸或回印社",
              "duration_sec": 20,
              "oral_text": "看完南岸湖山，往东北沿湖岸走是柳浪闻莺和湖滨，也可以直接回西泠印社主线。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            }
          ],
          "follow_up_hooks": [
            {
              "label": "沿东南湖岸走 → 去柳浪闻莺",
              "target_poi_id": "wl_12_liulangwenying"
            },
            {
              "label": "回孤山北线 → 回西泠印社",
              "target_scenic_id": "xiling_yinshe_hz",
              "target_poi_id": "poi_01_shemen"
            }
          ],
          "source_facts": [
            "原雷峰塔建于北宋太平兴国二年（977年），由吴越国王钱俶所建；1924年旧塔倒塌，2002年在原址上建成保护性新塔并保留底层古塔遗址。",
            "对面南屏山麓有净慈寺，钟声与“南屏晚钟”历史典故相传至今。"
          ]
        }
      ],
      "map_short_name": "雷峰塔",
      "zone": "lake_central",
      "map_node": {},
      "adjacent_poi_ids": [
        "wl_12_liulangwenying",
        "poi_01_shemen"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_wl10_1",
          "cue_keyword": "夕照山塔身与底层遗址",
          "caption_15": "新塔保护罩下护着吴越古塔遗址，对面即净慈寺",
          "focus_hint": "看夕照山顶塔身轮廓、底层遗址展示与对面南屏山麓"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "夕照山顶的八面五层阁楼式新塔与底层原塔砖遗址保护罩，对面即净慈寺山门",
          "segments": [
            {
              "segment_id": "seg_wl10_01",
              "title": "第 1 节 · 西湖南岸的醒目的地标",
              "duration_sec": 22,
              "oral_text": "走到西湖南岸夕照山，这座塔一眼就能认出来，和北岸的孤山、西泠印社刚好隔湖相对。"
            },
            {
              "segment_id": "seg_wl10_02",
              "title": "第 2 节 · 遗址保护罩与吴越渊源",
              "duration_sec": 36,
              "oral_text": "原雷峰塔建于北宋初年，由吴越国王钱俶所建，1924年倒塌；如今的新塔建在原址上，像保护罩一样把底层古塔遗址留存下来。傍晚看夕阳洒向湖面，对面就是南屏山麓的净慈寺。"
            },
            {
              "segment_id": "seg_wl10_03",
              "title": "第 3 节 · 顺路衔接东南湖岸或回印社",
              "duration_sec": 20,
              "oral_text": "看完南岸湖山，往东北沿湖岸走是柳浪闻莺和湖滨，也可以直接回西泠印社主线。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看雷峰塔塔身与湖山落日方向",
          "duration_sec": 25,
          "oral_text": "雷峰塔在西湖南岸夕照山，原塔由吴越钱俶始建于977年，现塔在原址上建成并保护底层古塔遗址。这里视野开阔，傍晚适合看夕照湖景，对面是净慈寺。"
        },
        "insider_tips": {
          "visual_anchor_hint": "留意新塔底部对旧塔遗址的展示与湖山远眺角度",
          "duration_sec": 23,
          "oral_text": "看门道啦：来雷峰塔除了看湖景和传说，别忘了留意底层古塔遗址的保护与展示，把“吴越建塔—坍塌—遗址保护”的完整脉络连起来看更有味道。"
        }
      }
    },
    {
      "poi_id": "wl_11_hubin",
      "scenic_id": "westlake_hangzhou_ext",
      "name": "湖滨晴雨与音乐喷泉",
      "aliases": [
        "湖滨",
        "湖滨路",
        "西湖音乐喷泉",
        "湖滨步行街"
      ],
      "order_index": 20,
      "tier": "quick_summary",
      "geo_fence": {
        "lat": 30.2512,
        "lng": 120.1585,
        "radius_m": 50
      },
      "one_line_highlight": "连接西湖东岸与城市商圈的亲水长廊，傍晚看湖山与晚霞",
      "visual_anchor_hint": "看东岸亲水步道、远处宝石山与湖面轮廓，以及湖滨沿线休闲空间",
      "cover_image_url": null,
      "detail_image_url": null,
      "storyline_tags": [
        "东岸衔接",
        "傍晚散步",
        "城市接驳"
      ],
      "stories": [
        {
          "story_id": "wl_story_11_hubin",
          "title": "连接西湖东岸与城市商圈的亲水长廊，傍晚看湖山与晚霞",
          "story_type": "quick_summary",
          "is_locked": false,
          "pack_id": "westlake_classic_pack",
          "verified_facts": [
            "湖滨位于西湖东岸，是串联湖区与杭州市区步行街、地铁交通的重要节点。",
            "沿湖滨步道向西可望湖面及远山轮廓，适合散步衔接返程或晚餐。"
          ],
          "segments": [
            {
              "segment_id": "seg_wl11_01",
              "title": "第 1 节 · 湖山与城市生活无缝衔接",
              "duration_sec": 22,
              "oral_text": "走到湖滨这一带，西湖东岸最热闹的生活气息就接上了，交通、餐饮和亲水步道都在一块。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_11_01.mp3"
            },
            {
              "segment_id": "seg_wl11_02",
              "title": "第 2 节 · 散步、看湖与返程枢纽",
              "duration_sec": 30,
              "oral_text": "从孤山和白堤一路走过来，湖滨很适合停下来吹风看湖山，顺便解决吃饭、休息或坐地铁返程，把自然风景和城市便利连在一起。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            },
            {
              "segment_id": "seg_wl11_03",
              "title": "第 3 节 · 往北接断桥，往南去柳浪闻莺",
              "duration_sec": 20,
              "oral_text": "想继续沿湖走，往北是断桥和白堤，往南则是垂柳成行的柳浪闻莺。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            }
          ],
          "follow_up_hooks": [
            {
              "label": "沿湖岸向北 → 去断桥残雪",
              "target_poi_id": "wl_04_duanqiao"
            },
            {
              "label": "沿湖岸向南 → 去柳浪闻莺",
              "target_poi_id": "wl_12_liulangwenying"
            }
          ],
          "source_facts": [
            "湖滨位于西湖东岸，是串联湖区与杭州市区步行街、地铁交通的重要节点。",
            "沿湖滨步道向西可望湖面及远山轮廓，适合散步衔接返程、用餐或傍晚看湖景。"
          ]
        }
      ],
      "map_short_name": "湖滨",
      "zone": "lake_central",
      "map_node": {},
      "adjacent_poi_ids": [
        "wl_04_duanqiao",
        "wl_12_liulangwenying"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_wl11_1",
          "cue_keyword": "东岸亲水步道与湖山",
          "caption_15": "连着湖区与城市街区，傍晚适合看晚霞与接驳",
          "focus_hint": "看东岸亲水步道、远处宝石山与湖面方向"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "看东岸亲水步道、远处宝石山与湖面轮廓，以及湖滨沿线休闲空间",
          "segments": [
            {
              "segment_id": "seg_wl11_01",
              "title": "第 1 节 · 湖山与城市生活无缝衔接",
              "duration_sec": 22,
              "oral_text": "走到湖滨这一带，西湖东岸最热闹的生活气息就接上了，交通、餐饮和亲水步道都在一块。"
            },
            {
              "segment_id": "seg_wl11_02",
              "title": "第 2 节 · 散步、看湖与返程枢纽",
              "duration_sec": 30,
              "oral_text": "从孤山和白堤一路走过来，湖滨很适合停下来吹风看湖山，顺便解决吃饭、休息或坐地铁返程，把自然风景和城市便利连在一起。"
            },
            {
              "segment_id": "seg_wl11_03",
              "title": "第 3 节 · 往北接断桥，往南去柳浪闻莺",
              "duration_sec": 20,
              "oral_text": "想继续沿湖走，往北是断桥和白堤，往南则是垂柳成行的柳浪闻莺。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看湖滨亲水步道与湖面方向",
          "duration_sec": 24,
          "oral_text": "湖滨在西湖东岸，是连接湖区与城市商圈、交通接驳的重要节点。沿湖步道适合傍晚看湖山与晚霞，往北通断桥，往南接柳浪闻莺。"
        },
        "insider_tips": {
          "visual_anchor_hint": "留意亲水步道与背后城市街区的步行切换",
          "duration_sec": 22,
          "oral_text": "看门道啦：东岸亲水长廊人流较集中，走累了往内侧街区走几步就是商业与餐饮配套，适合作为半日游的收尾或补给站。"
        }
      }
    },
    {
      "poi_id": "wl_12_liulangwenying",
      "scenic_id": "westlake_hangzhou_ext",
      "name": "柳浪闻莺",
      "aliases": [
        "柳浪",
        "闻莺",
        "西湖南偏东湖岸"
      ],
      "order_index": 21,
      "tier": "quick_summary",
      "geo_fence": {
        "lat": 30.2442,
        "lng": 120.1558,
        "radius_m": 50
      },
      "one_line_highlight": "西湖十景之一，沿东南湖岸铺展的垂柳长廊与开阔草坪",
      "visual_anchor_hint": "看湖岸成行垂柳、开阔草坪以及隔水相望的湖山视野",
      "cover_image_url": null,
      "detail_image_url": null,
      "storyline_tags": [
        "西湖十景",
        "垂柳湖岸",
        "东南线连游"
      ],
      "stories": [
        {
          "story_id": "wl_story_12_liulangwenying",
          "title": "西湖十景之一，沿东南湖岸铺展的垂柳长廊与开阔草坪",
          "story_type": "quick_summary",
          "is_locked": false,
          "pack_id": "westlake_classic_pack",
          "verified_facts": [
            "柳浪闻莺位于西湖东南岸，为南宋以来“西湖十景”之一。",
            "园内以大片垂柳与沿湖林荫步道见长，是东南湖岸标志性绿地。"
          ],
          "segments": [
            {
              "segment_id": "seg_wl12_01",
              "title": "第 1 节 · 东南湖岸的垂柳绿意",
              "duration_sec": 22,
              "oral_text": "走到柳浪闻莺，西湖东南岸的垂柳长廊和草坪就铺开了，树荫充足，走起来很轻松。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_12_01.mp3"
            },
            {
              "segment_id": "seg_wl12_02",
              "title": "第 2 节 · 老牌西湖十景的慢节奏",
              "duration_sec": 30,
              "oral_text": "柳浪闻莺是南宋以来的西湖十景之一，以垂柳和沿湖步道著称。不像山路那样需要爬坡，适合顺着水边慢慢溜达、吹吹湖风。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            },
            {
              "segment_id": "seg_wl12_03",
              "title": "第 3 节 · 往南接雷峰塔，往北回湖滨",
              "duration_sec": 18,
              "oral_text": "从这儿往南走可接南山路与雷峰塔方向，往北则是湖滨与断桥。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            }
          ],
          "follow_up_hooks": [
            {
              "label": "向南走 → 去雷峰夕照与南屏晚钟",
              "target_poi_id": "wl_10_leifengta"
            },
            {
              "label": "向北走 → 去湖滨晴雨与音乐喷泉",
              "target_poi_id": "wl_11_hubin"
            }
          ],
          "source_facts": [
            "柳浪闻莺位于西湖东南岸，为南宋以来“西湖十景”之一。",
            "园内以大片垂柳与沿湖林荫步道见长，是东南湖岸标志性绿地，向南可接南山路与雷峰塔方向。"
          ]
        }
      ],
      "map_short_name": "柳浪闻莺",
      "zone": "lake_central",
      "map_node": {},
      "adjacent_poi_ids": [
        "wl_10_leifengta",
        "wl_11_hubin"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_wl12_1",
          "cue_keyword": "东南湖岸垂柳与草坪",
          "caption_15": "南宋西湖十景之一，沿湖垂柳成排适合慢走",
          "focus_hint": "看湖岸成行垂柳、草坪与隔水相望的湖山视野"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "看湖岸成行垂柳、开阔草坪以及隔水相望的湖山视野",
          "segments": [
            {
              "segment_id": "seg_wl12_01",
              "title": "第 1 节 · 东南湖岸的垂柳绿意",
              "duration_sec": 22,
              "oral_text": "走到柳浪闻莺，西湖东南岸的垂柳长廊和草坪就铺开了，树荫充足，走起来很轻松。"
            },
            {
              "segment_id": "seg_wl12_02",
              "title": "第 2 节 · 老牌西湖十景的慢节奏",
              "duration_sec": 30,
              "oral_text": "柳浪闻莺是南宋以来的西湖十景之一，以垂柳和沿湖步道著称。不像山路那样需要爬坡，适合顺着水边慢慢溜达、吹吹湖风。"
            },
            {
              "segment_id": "seg_wl12_03",
              "title": "第 3 节 · 往南接雷峰塔，往北回湖滨",
              "duration_sec": 18,
              "oral_text": "从这儿往南走可接南山路与雷峰塔方向，往北则是湖滨与断桥。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看沿湖垂柳与东南湖岸绿地",
          "duration_sec": 24,
          "oral_text": "柳浪闻莺在西湖东南岸，是西湖十景之一。沿湖垂柳成排、步道平缓，适合慢走歇脚；往北接湖滨，往南通往雷峰塔与南山路方向。"
        },
        "insider_tips": {
          "visual_anchor_hint": "观察垂柳枝条垂落水面与远山层次",
          "duration_sec": 21,
          "oral_text": "看门道啦：沿着水边走时留意柳枝与湖面的距离，树荫挡住烈日的同时还能留出望向湖心的缝隙，很适合惬意散步。"
        }
      }
    },
    {
      "poi_id": "wl_13_gushanzhongxin",
      "scenic_id": "westlake_hangzhou_ext",
      "name": "孤山与放鹤亭",
      "aliases": [
        "孤山",
        "放鹤亭",
        "林和靖"
      ],
      "order_index": 22,
      "tier": "adjacent_full",
      "geo_fence": {
        "lat": 30.2512,
        "lng": 120.1415,
        "radius_m": 40
      },
      "one_line_highlight": "孤山腹地文人雅集片区，串起北宋隐士掌故与近现代文化记忆",
      "visual_anchor_hint": "看孤山林间小径、放鹤亭一带题咏与山林静谧氛围",
      "cover_image_url": null,
      "detail_image_url": null,
      "storyline_tags": [
        "孤山深挖",
        "文人掌故",
        "出社衔接"
      ],
      "stories": [
        {
          "story_id": "wl_story_13_gushanzhongxin",
          "title": "孤山腹地文人雅集片区，串起北宋隐士掌故与近现代文化记忆",
          "story_type": "guide_oral",
          "is_locked": false,
          "pack_id": "westlake_adjacent_free",
          "verified_facts": [
            "孤山是西湖最大的天然岛屿，北宋隐士林逋（林和靖）曾隐居孤山，留下“梅妻鹤子”典故。",
            "孤山集中了多处历史文化与近现代纪念点位，与西泠印社同处孤山文化圈。"
          ],
          "segments": [
            {
              "segment_id": "seg_wl13_01",
              "title": "第 1 节 · 孤山深处的清静小径",
              "duration_sec": 22,
              "oral_text": "出了西泠印社还想在孤山多待一会儿，往孤山腹地走几步，林木更静，文人味道也更浓。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_13_01.mp3"
            },
            {
              "segment_id": "seg_wl13_02",
              "title": "第 2 节 · 从林和靖到近现代文脉",
              "duration_sec": 34,
              "oral_text": "孤山历来是文人爱待的地方，北宋林逋“梅妻鹤子”的隐逸故事就和这里连在一起，后来也留下了不少近现代文化记忆，把一座小岛写满了故事。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_13_02.mp3"
            },
            {
              "segment_id": "seg_wl13_03",
              "title": "第 3 节 · 向东出平湖秋月或回印社",
              "duration_sec": 20,
              "oral_text": "在孤山树荫下歇够了，往东走是平湖秋月和白堤，往西拐就能回到西泠印社。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": "/assets/audio/westlake/wl_seg_13_03.mp3"
            }
          ],
          "follow_up_hooks": [
            {
              "label": "向东步行 → 去平湖秋月",
              "target_poi_id": "wl_02_pinghuqiuyue"
            },
            {
              "label": "回西泠印社主线 → 去社门与月洞门",
              "target_scenic_id": "xiling_yinshe_hz",
              "target_poi_id": "poi_01_shemen"
            }
          ],
          "source_facts": [
            "孤山是西湖最大天然岛屿，北宋隐士林逋（林和靖）曾隐居孤山，留下“梅妻鹤子”典故，放鹤亭与其纪念相关。",
            "孤山集中了多处历史文化与近现代纪念点位，与西泠印社同处孤山文化圈。"
          ]
        }
      ],
      "map_short_name": "放鹤亭",
      "zone": "gushan_beishan",
      "map_node": {},
      "adjacent_poi_ids": [
        "wl_02_pinghuqiuyue",
        "poi_01_shemen"
      ],
      "visual_sync_frames": [
        {
          "frame_id": "f_wl13_1",
          "cue_keyword": "孤山林间小径与亭榭",
          "caption_15": "北宋“梅妻鹤子”隐逸掌故与孤山文脉延续",
          "focus_hint": "看孤山林间小径、碑亭题咏与静谧山林氛围"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "看孤山林间小径、放鹤亭一带题咏与山林静谧氛围",
          "segments": [
            {
              "segment_id": "seg_wl13_01",
              "title": "第 1 节 · 孤山深处的清静小径",
              "duration_sec": 22,
              "oral_text": "出了西泠印社还想在孤山多待一会儿，往孤山腹地走几步，林木更静，文人味道也更浓。"
            },
            {
              "segment_id": "seg_wl13_02",
              "title": "第 2 节 · 从林和靖到近现代文脉",
              "duration_sec": 34,
              "oral_text": "孤山历来是文人爱待的地方，北宋林逋“梅妻鹤子”的隐逸故事就和这里连在一起，后来也留下了不少近现代文化记忆，把一座小岛写满了故事。"
            },
            {
              "segment_id": "seg_wl13_03",
              "title": "第 3 节 · 向东出平湖秋月或回印社",
              "duration_sec": 20,
              "oral_text": "在孤山树荫下歇够了，往东走是平湖秋月和白堤，往西拐就能回到西泠印社。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看孤山腹地林荫小径与纪念亭榭",
          "duration_sec": 25,
          "oral_text": "孤山腹地串联着北宋林逋“梅妻鹤子”的隐逸典故与近现代文化印记，与西泠印社同处孤山文脉圈。林间安静，适合慢逛，往东可达平湖秋月。"
        },
        "insider_tips": {
          "visual_anchor_hint": "体会孤山内部小径的静谧度与外围湖岸的热闹反差",
          "duration_sec": 22,
          "oral_text": "看门道啦：孤山外围沿湖很热闹，但往山腹小径走几十步立刻安静下来，这种“一步进山林”的静谧正是孤山能留住文人的原因。"
        }
      }
    },
    {
      "poi_id": "wl_14_maojiabu_yuhuguan",
      "scenic_id": "westlake_hangzhou_ext",
      "aliases": [],
      "tier": "quick_summary",
      "map_node": {},
      "zone": "lake_central",
      "stories": [
        {
          "story_id": "story_wl_14_maojiabu_yuhuguan",
          "story_type": "guide_oral",
          "pack_id": "free_core",
          "is_locked": false,
          "verified_facts": [],
          "segments": [
            {
              "segment_id": "seg_wl14_01",
              "title": "第 1 节 · 躲开闹市，走进西湖西侧水湾",
              "duration_sec": 22,
              "oral_text": "走到茅家埠和浴鹄湾这一带，西湖西侧的幽静感就出来了，水湾曲折、栈桥穿林而过。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            },
            {
              "segment_id": "seg_wl14_02",
              "title": "第 2 节 · 适合慢走的林水格局",
              "duration_sec": 32,
              "oral_text": "和断桥、湖滨的热闹不同，这里更偏重水湾、木栈桥和林间小径的组合。水波、树影和安静的步道连成一片，很适合不想赶路、想慢慢走一段的人。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            },
            {
              "segment_id": "seg_wl14_03",
              "title": "第 3 节 · 衔接苏堤或回孤山北线",
              "duration_sec": 20,
              "oral_text": "在水湾边歇够了，往东可接苏堤与花港观鱼，往北则能连回曲院风荷和孤山方向。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            }
          ],
          "follow_up_hooks": [
            {
              "label": "向东衔接长堤 → 去苏堤春晓",
              "target_poi_id": "wl_08_sudi"
            },
            {
              "label": "向北衔接水榭 → 去曲院风荷",
              "target_poi_id": "wl_06_quyuanfenghe"
            }
          ],
          "title": "西湖西侧藏在林水间的幽静水湾与木栈桥，适合安静散步",
          "source_facts": [
            "茅家埠与浴鹄湾位于西湖西侧（西里湖以西一带），以曲折水湾、亲水栈桥、亭廊与林木水草景观见长。",
            "相较于东岸与断桥一带，西侧水湾区域整体氛围更为幽静，适合喜欢慢节奏散步的游客。"
          ]
        }
      ],
      "name": "茅家埠与浴鹄湾",
      "order_index": 23,
      "map_short_name": "浴鹄湾",
      "geo_fence": {
        "lat": 30.2378,
        "lng": 120.1235,
        "radius_m": 50
      },
      "one_line_highlight": "西湖西侧藏在林水间的幽静水湾与木栈桥，适合安静散步",
      "visual_anchor_hint": "留意水湾木栈桥、沿岸芦苇水草与林间静谧步道",
      "visual_sync_frames": [
        {
          "frame_id": "f_wl14_1",
          "cue_keyword": "水湾木栈桥与林水景致",
          "caption_15": "西湖西侧幽静水湾，木栈桥穿林过水、人流较舒缓",
          "focus_hint": "看水湾木栈桥、沿岸水草与林间静谧步道"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "留意水湾木栈桥、沿岸芦苇水草与林间静谧步道",
          "segments": [
            {
              "segment_id": "seg_wl14_01",
              "title": "第 1 节 · 躲开闹市，走进西湖西侧水湾",
              "duration_sec": 22,
              "oral_text": "走到茅家埠和浴鹄湾这一带，西湖西侧的幽静感就出来了，水湾曲折、栈桥穿林而过。"
            },
            {
              "segment_id": "seg_wl14_02",
              "title": "第 2 节 · 适合慢走的林水格局",
              "duration_sec": 32,
              "oral_text": "和断桥、湖滨的热闹不同，这里更偏重水湾、木栈桥和林间小径的组合。水波、树影和安静的步道连成一片，很适合不想赶路、想慢慢走一段的人。"
            },
            {
              "segment_id": "seg_wl14_03",
              "title": "第 3 节 · 衔接苏堤或回孤山北线",
              "duration_sec": 20,
              "oral_text": "在水湾边歇够了，往东可接苏堤与花港观鱼，往北则能连回曲院风荷和孤山方向。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看水湾木栈桥与林间步道",
          "duration_sec": 25,
          "oral_text": "茅家埠和浴鹄湾在西湖西侧，以曲折水湾、木栈桥和林水步道为特色。整体氛围比湖东更安静，适合喜欢慢节奏散步的游客，可顺路接苏堤或曲院风荷。"
        },
        "insider_tips": {
          "visual_anchor_hint": "留意栈桥与水岸植物层次，挑安静段慢行",
          "duration_sec": 22,
          "oral_text": "看门道啦：西湖西侧水湾胜在层次丰富——水边有植物、水上过栈桥、岸边是林荫，走起来比单纯沿大路散步更有探幽感。"
        }
      },
      "adjacent_poi_ids": [
        "wl_08_sudi",
        "wl_06_quyuanfenghe"
      ]
    },
    {
      "poi_id": "wl_15_yangongdi",
      "scenic_id": "westlake_hangzhou_ext",
      "aliases": [],
      "tier": "quick_summary",
      "map_node": {},
      "zone": "lake_central",
      "stories": [
        {
          "story_id": "story_wl_15_yangongdi",
          "story_type": "guide_oral",
          "pack_id": "free_core",
          "is_locked": false,
          "verified_facts": [],
          "segments": [
            {
              "segment_id": "seg_wl15_01",
              "title": "第 1 节 · 西湖西侧的“堤连水湾”",
              "duration_sec": 24,
              "oral_text": "走到杨公堤这一带，长堤和西侧水湾交织在一起，过桥看水很有西湖西线的舒展感。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            },
            {
              "segment_id": "seg_wl15_02",
              "title": "第 2 节 · 杨公堤与清代园林郭庄",
              "duration_sec": 36,
              "oral_text": "杨公堤是明代杭州知府杨孟瑛疏浚筑堤而成，堤上有六桥串联水湾；堤畔还藏着清代私家园林郭庄，地方不大却把借景和庭院布局做得十分讲究。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            },
            {
              "segment_id": "seg_wl15_03",
              "title": "第 3 节 · 往北接曲院风荷，往南连浴鹄湾",
              "duration_sec": 20,
              "oral_text": "从杨公堤往北可接曲院风荷与北山街，往南则是茅家埠和浴鹄湾。",
              "audio_status": "text_updated",
              "audio_url": null,
              "previous_audio_url": null
            }
          ],
          "follow_up_hooks": [
            {
              "label": "向北步行 → 去曲院风荷",
              "target_poi_id": "wl_06_quyuanfenghe"
            },
            {
              "label": "向南步行 → 去茅家埠与浴鹄湾",
              "target_poi_id": "wl_14_maojiabu_yuhuguan"
            }
          ],
          "title": "串联西里湖水湾的六桥长堤，藏着清代江南私家园林郭庄",
          "source_facts": [
            "杨公堤位于西湖西侧，明代弘治年间杭州知府杨孟瑛主持疏浚西湖并筑堤，堤上有六桥串联水湾。",
            "郭庄（又名端友别墅）位于杨公堤畔卧龙桥侧，是杭州现存较完整的清代私家园林之一，以借景西湖与精巧布局闻名。"
          ]
        }
      ],
      "name": "杨公堤与郭庄",
      "order_index": 24,
      "map_short_name": "杨公堤",
      "geo_fence": {
        "lat": 30.2448,
        "lng": 120.1275,
        "radius_m": 45
      },
      "one_line_highlight": "串联西里湖水湾的六桥长堤，藏着清代江南私家园林郭庄",
      "visual_anchor_hint": "看杨公堤桥水相连的堤景与郭庄粉墙黛瓦庭院，体会水湾穿堤的层次",
      "visual_sync_frames": [
        {
          "frame_id": "f_wl15_1",
          "cue_keyword": "杨公堤水湾与郭庄园林",
          "caption_15": "明代杨孟瑛筑堤连水湾，畔有清代私家园林郭庄",
          "focus_hint": "看杨公堤桥水相连的堤景与郭庄粉墙黛瓦庭院"
        }
      ],
      "modes": {
        "guide_story": {
          "visual_anchor_hint": "看杨公堤桥水相连的堤景与郭庄粉墙黛瓦庭院，体会水湾穿堤的层次",
          "segments": [
            {
              "segment_id": "seg_wl15_01",
              "title": "第 1 节 · 西湖西侧的“堤连水湾”",
              "duration_sec": 24,
              "oral_text": "走到杨公堤这一带，长堤和西侧水湾交织在一起，过桥看水很有西湖西线的舒展感。"
            },
            {
              "segment_id": "seg_wl15_02",
              "title": "第 2 节 · 杨公堤与清代园林郭庄",
              "duration_sec": 36,
              "oral_text": "杨公堤是明代杭州知府杨孟瑛疏浚筑堤而成，堤上有六桥串联水湾；堤畔还藏着清代私家园林郭庄，地方不大却把借景和庭院布局做得十分讲究。"
            },
            {
              "segment_id": "seg_wl15_03",
              "title": "第 3 节 · 往北接曲院风荷，往南连浴鹄湾",
              "duration_sec": 20,
              "oral_text": "从杨公堤往北可接曲院风荷与北山街，往南则是茅家埠和浴鹄湾。"
            }
          ]
        },
        "quick_30s": {
          "visual_anchor_hint": "看杨公堤桥水景致与郭庄庭院",
          "duration_sec": 25,
          "oral_text": "杨公堤由明代杨孟瑛主持筑堤，以六桥串联西湖西侧水湾；堤畔的郭庄是杭州现存较完整的清代私家园林之一，布局精巧，往北可接曲院风荷。"
        },
        "insider_tips": {
          "visual_anchor_hint": "观察园林内部回廊、水池与外部湖山的借景关系",
          "duration_sec": 23,
          "oral_text": "看门道啦：逛郭庄这类江南私家园林，重点看“借景”和“框景”——廊窗、漏窗把外面的湖光山色裁成一幅幅活画，比只看单座房子更有韵味。"
        }
      },
      "adjacent_poi_ids": [
        "wl_06_quyuanfenghe",
        "wl_14_maojiabu_yuhuguan"
      ]
    }
  ]
};

// Normalize imported libraries once, before both the UI and gateway consume them.
function adaptPoiLibrary(items){
  const seenIds=new Map(),seenNames=new Map(),result=[],remap=new Map();
  for(const raw of items||[]){if(!raw||!raw.poi_id||!raw.name)continue;const key=String(raw.name).normalize('NFKC').replace(/\s+/g,'').toLowerCase();const previous=seenIds.get(raw.poi_id)||seenNames.get(key);if(previous){remap.set(raw.poi_id,previous.poi_id);continue}const p={...raw};p.map_short_name=Array.from(p.map_short_name||p.name).slice(0,4).join('');let story={...(p.stories?.[0]||{})};let guide=p.modes?.guide_story||{};story.segments=guide.segments?.length?guide.segments:(story.segments?.length?story.segments:[{segment_id:p.poi_id+'_legacy',oral_text:story.oral_text||p.oral_text||'',duration_sec:story.duration_sec||p.duration_sec||30}]);story.verified_facts=story.verified_facts||p.verified_facts||[];story.follow_up_hooks=p.next_hooks||story.follow_up_hooks||[];p.stories=[story,...(p.stories||[]).slice(1)];p.modes={...(p.modes||{}),guide_story:{...guide,segments:story.segments}};result.push(p);seenIds.set(p.poi_id,p);seenNames.set(key,p)}
  for(const p of result){for(const h of p.stories[0].follow_up_hooks||[])if(remap.has(h.target_poi_id))h.target_poi_id=remap.get(h.target_poi_id)}return result;
}
seed.poi_spots=adaptPoiLibrary(seed.poi_spots);
